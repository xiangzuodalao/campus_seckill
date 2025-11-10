package com.hmdp.mapper;

import com.hmdp.entity.Follow;
import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;

/**
 * <p>
 *  Mapper 接口
 * </p>
 *
 * @author 虎哥
 * @since 2021-12-22
 */
public interface FollowMapper extends BaseMapper<Follow> {
    @Select("select count(*) from tb_follow where user_id = #{userId} and follow_user_id = #{followUserId}")
    int isFollow(Long userId, Long followUserId);
    @Delete("delete from tb_follow where user_id = #{userId} and follow_user_id = #{followUserId}")
    void deleteByUserIdAndFollowUserId(Long userId, Long followUserId);
    @Select("select * from tb_follow where follow_user_id = #{followUserId}")
    List<Follow> listByFollowUserId(Long followUserId);
}
