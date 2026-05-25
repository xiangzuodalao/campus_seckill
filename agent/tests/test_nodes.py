from graph.nodes import _normalize_criteria


def test_normalize_price_and_sort():
    criteria = _normalize_criteria(
        {
            "category": "日料",
            "min_price": "100",
            "max_price": "200",
            "keywords": ["寿司", ""],
            "sort": "unknown",
        }
    )

    assert criteria["category"] == "日料"
    assert criteria["min_price"] == 100
    assert criteria["max_price"] == 200
    assert criteria["keywords"] == ["寿司"]
    assert criteria["sort"] == "score"
