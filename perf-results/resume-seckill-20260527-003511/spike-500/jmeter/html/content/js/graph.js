/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 6.0, "minX": 0.0, "maxY": 2595.0, "series": [{"data": [[0.0, 6.0], [0.1, 10.0], [0.2, 11.0], [0.3, 13.0], [0.4, 14.0], [0.5, 15.0], [0.6, 17.0], [0.7, 18.0], [0.8, 19.0], [0.9, 20.0], [1.0, 21.0], [1.1, 22.0], [1.2, 23.0], [1.3, 25.0], [1.4, 26.0], [1.5, 27.0], [1.6, 28.0], [1.7, 29.0], [1.8, 30.0], [1.9, 31.0], [2.0, 32.0], [2.1, 33.0], [2.2, 34.0], [2.3, 35.0], [2.4, 36.0], [2.5, 37.0], [2.6, 38.0], [2.7, 40.0], [2.8, 40.0], [2.9, 42.0], [3.0, 43.0], [3.1, 44.0], [3.2, 45.0], [3.3, 46.0], [3.4, 47.0], [3.5, 49.0], [3.6, 50.0], [3.7, 51.0], [3.8, 52.0], [3.9, 54.0], [4.0, 55.0], [4.1, 56.0], [4.2, 58.0], [4.3, 59.0], [4.4, 61.0], [4.5, 63.0], [4.6, 66.0], [4.7, 67.0], [4.8, 69.0], [4.9, 70.0], [5.0, 72.0], [5.1, 74.0], [5.2, 76.0], [5.3, 78.0], [5.4, 80.0], [5.5, 82.0], [5.6, 84.0], [5.7, 87.0], [5.8, 90.0], [5.9, 92.0], [6.0, 94.0], [6.1, 97.0], [6.2, 99.0], [6.3, 102.0], [6.4, 104.0], [6.5, 106.0], [6.6, 109.0], [6.7, 111.0], [6.8, 113.0], [6.9, 115.0], [7.0, 118.0], [7.1, 121.0], [7.2, 123.0], [7.3, 126.0], [7.4, 129.0], [7.5, 131.0], [7.6, 133.0], [7.7, 136.0], [7.8, 138.0], [7.9, 141.0], [8.0, 143.0], [8.1, 145.0], [8.2, 147.0], [8.3, 150.0], [8.4, 152.0], [8.5, 154.0], [8.6, 156.0], [8.7, 158.0], [8.8, 160.0], [8.9, 161.0], [9.0, 163.0], [9.1, 165.0], [9.2, 167.0], [9.3, 168.0], [9.4, 170.0], [9.5, 172.0], [9.6, 174.0], [9.7, 176.0], [9.8, 178.0], [9.9, 179.0], [10.0, 181.0], [10.1, 182.0], [10.2, 183.0], [10.3, 184.0], [10.4, 186.0], [10.5, 187.0], [10.6, 188.0], [10.7, 189.0], [10.8, 189.0], [10.9, 190.0], [11.0, 191.0], [11.1, 192.0], [11.2, 193.0], [11.3, 193.0], [11.4, 194.0], [11.5, 195.0], [11.6, 196.0], [11.7, 197.0], [11.8, 198.0], [11.9, 198.0], [12.0, 199.0], [12.1, 200.0], [12.2, 201.0], [12.3, 202.0], [12.4, 203.0], [12.5, 203.0], [12.6, 204.0], [12.7, 204.0], [12.8, 205.0], [12.9, 205.0], [13.0, 206.0], [13.1, 207.0], [13.2, 207.0], [13.3, 208.0], [13.4, 208.0], [13.5, 209.0], [13.6, 209.0], [13.7, 210.0], [13.8, 210.0], [13.9, 211.0], [14.0, 211.0], [14.1, 212.0], [14.2, 212.0], [14.3, 213.0], [14.4, 213.0], [14.5, 214.0], [14.6, 214.0], [14.7, 215.0], [14.8, 215.0], [14.9, 216.0], [15.0, 216.0], [15.1, 217.0], [15.2, 217.0], [15.3, 218.0], [15.4, 218.0], [15.5, 219.0], [15.6, 219.0], [15.7, 220.0], [15.8, 220.0], [15.9, 220.0], [16.0, 221.0], [16.1, 221.0], [16.2, 222.0], [16.3, 222.0], [16.4, 223.0], [16.5, 223.0], [16.6, 224.0], [16.7, 224.0], [16.8, 225.0], [16.9, 225.0], [17.0, 225.0], [17.1, 226.0], [17.2, 226.0], [17.3, 227.0], [17.4, 227.0], [17.5, 228.0], [17.6, 228.0], [17.7, 228.0], [17.8, 228.0], [17.9, 229.0], [18.0, 229.0], [18.1, 229.0], [18.2, 230.0], [18.3, 230.0], [18.4, 230.0], [18.5, 231.0], [18.6, 231.0], [18.7, 231.0], [18.8, 231.0], [18.9, 232.0], [19.0, 232.0], [19.1, 232.0], [19.2, 233.0], [19.3, 233.0], [19.4, 233.0], [19.5, 233.0], [19.6, 234.0], [19.7, 234.0], [19.8, 234.0], [19.9, 234.0], [20.0, 235.0], [20.1, 235.0], [20.2, 235.0], [20.3, 235.0], [20.4, 236.0], [20.5, 236.0], [20.6, 236.0], [20.7, 236.0], [20.8, 237.0], [20.9, 237.0], [21.0, 237.0], [21.1, 237.0], [21.2, 238.0], [21.3, 238.0], [21.4, 238.0], [21.5, 238.0], [21.6, 239.0], [21.7, 239.0], [21.8, 239.0], [21.9, 239.0], [22.0, 240.0], [22.1, 240.0], [22.2, 240.0], [22.3, 240.0], [22.4, 241.0], [22.5, 241.0], [22.6, 241.0], [22.7, 241.0], [22.8, 242.0], [22.9, 242.0], [23.0, 242.0], [23.1, 242.0], [23.2, 243.0], [23.3, 243.0], [23.4, 243.0], [23.5, 243.0], [23.6, 244.0], [23.7, 244.0], [23.8, 244.0], [23.9, 244.0], [24.0, 244.0], [24.1, 245.0], [24.2, 245.0], [24.3, 245.0], [24.4, 245.0], [24.5, 246.0], [24.6, 246.0], [24.7, 246.0], [24.8, 246.0], [24.9, 247.0], [25.0, 247.0], [25.1, 247.0], [25.2, 247.0], [25.3, 247.0], [25.4, 248.0], [25.5, 248.0], [25.6, 248.0], [25.7, 248.0], [25.8, 249.0], [25.9, 249.0], [26.0, 249.0], [26.1, 249.0], [26.2, 250.0], [26.3, 250.0], [26.4, 250.0], [26.5, 250.0], [26.6, 251.0], [26.7, 251.0], [26.8, 251.0], [26.9, 251.0], [27.0, 252.0], [27.1, 252.0], [27.2, 252.0], [27.3, 252.0], [27.4, 253.0], [27.5, 253.0], [27.6, 253.0], [27.7, 253.0], [27.8, 254.0], [27.9, 254.0], [28.0, 254.0], [28.1, 254.0], [28.2, 255.0], [28.3, 255.0], [28.4, 255.0], [28.5, 255.0], [28.6, 255.0], [28.7, 256.0], [28.8, 256.0], [28.9, 256.0], [29.0, 257.0], [29.1, 257.0], [29.2, 257.0], [29.3, 257.0], [29.4, 257.0], [29.5, 258.0], [29.6, 258.0], [29.7, 258.0], [29.8, 258.0], [29.9, 259.0], [30.0, 259.0], [30.1, 259.0], [30.2, 259.0], [30.3, 259.0], [30.4, 260.0], [30.5, 260.0], [30.6, 260.0], [30.7, 260.0], [30.8, 261.0], [30.9, 261.0], [31.0, 261.0], [31.1, 261.0], [31.2, 262.0], [31.3, 262.0], [31.4, 262.0], [31.5, 262.0], [31.6, 262.0], [31.7, 263.0], [31.8, 263.0], [31.9, 263.0], [32.0, 263.0], [32.1, 264.0], [32.2, 264.0], [32.3, 264.0], [32.4, 264.0], [32.5, 264.0], [32.6, 265.0], [32.7, 265.0], [32.8, 265.0], [32.9, 265.0], [33.0, 266.0], [33.1, 266.0], [33.2, 266.0], [33.3, 266.0], [33.4, 267.0], [33.5, 267.0], [33.6, 267.0], [33.7, 267.0], [33.8, 268.0], [33.9, 268.0], [34.0, 268.0], [34.1, 268.0], [34.2, 269.0], [34.3, 269.0], [34.4, 269.0], [34.5, 270.0], [34.6, 270.0], [34.7, 270.0], [34.8, 271.0], [34.9, 271.0], [35.0, 271.0], [35.1, 271.0], [35.2, 272.0], [35.3, 272.0], [35.4, 273.0], [35.5, 273.0], [35.6, 273.0], [35.7, 274.0], [35.8, 274.0], [35.9, 274.0], [36.0, 275.0], [36.1, 275.0], [36.2, 275.0], [36.3, 275.0], [36.4, 276.0], [36.5, 276.0], [36.6, 277.0], [36.7, 277.0], [36.8, 277.0], [36.9, 277.0], [37.0, 278.0], [37.1, 278.0], [37.2, 279.0], [37.3, 279.0], [37.4, 280.0], [37.5, 280.0], [37.6, 280.0], [37.7, 281.0], [37.8, 281.0], [37.9, 282.0], [38.0, 282.0], [38.1, 283.0], [38.2, 283.0], [38.3, 283.0], [38.4, 284.0], [38.5, 284.0], [38.6, 285.0], [38.7, 285.0], [38.8, 286.0], [38.9, 286.0], [39.0, 287.0], [39.1, 287.0], [39.2, 288.0], [39.3, 288.0], [39.4, 288.0], [39.5, 289.0], [39.6, 289.0], [39.7, 290.0], [39.8, 290.0], [39.9, 290.0], [40.0, 291.0], [40.1, 291.0], [40.2, 292.0], [40.3, 292.0], [40.4, 292.0], [40.5, 293.0], [40.6, 293.0], [40.7, 294.0], [40.8, 294.0], [40.9, 294.0], [41.0, 295.0], [41.1, 295.0], [41.2, 296.0], [41.3, 296.0], [41.4, 297.0], [41.5, 297.0], [41.6, 298.0], [41.7, 298.0], [41.8, 299.0], [41.9, 299.0], [42.0, 300.0], [42.1, 301.0], [42.2, 301.0], [42.3, 302.0], [42.4, 302.0], [42.5, 302.0], [42.6, 303.0], [42.7, 304.0], [42.8, 304.0], [42.9, 305.0], [43.0, 305.0], [43.1, 306.0], [43.2, 307.0], [43.3, 307.0], [43.4, 308.0], [43.5, 309.0], [43.6, 309.0], [43.7, 310.0], [43.8, 310.0], [43.9, 311.0], [44.0, 311.0], [44.1, 312.0], [44.2, 312.0], [44.3, 313.0], [44.4, 314.0], [44.5, 314.0], [44.6, 315.0], [44.7, 315.0], [44.8, 316.0], [44.9, 316.0], [45.0, 317.0], [45.1, 317.0], [45.2, 318.0], [45.3, 318.0], [45.4, 319.0], [45.5, 319.0], [45.6, 320.0], [45.7, 321.0], [45.8, 321.0], [45.9, 322.0], [46.0, 322.0], [46.1, 323.0], [46.2, 324.0], [46.3, 324.0], [46.4, 325.0], [46.5, 326.0], [46.6, 327.0], [46.7, 327.0], [46.8, 328.0], [46.9, 329.0], [47.0, 329.0], [47.1, 330.0], [47.2, 331.0], [47.3, 332.0], [47.4, 332.0], [47.5, 333.0], [47.6, 334.0], [47.7, 334.0], [47.8, 335.0], [47.9, 336.0], [48.0, 336.0], [48.1, 337.0], [48.2, 338.0], [48.3, 339.0], [48.4, 339.0], [48.5, 340.0], [48.6, 341.0], [48.7, 342.0], [48.8, 342.0], [48.9, 343.0], [49.0, 344.0], [49.1, 344.0], [49.2, 345.0], [49.3, 346.0], [49.4, 347.0], [49.5, 347.0], [49.6, 348.0], [49.7, 348.0], [49.8, 349.0], [49.9, 350.0], [50.0, 350.0], [50.1, 351.0], [50.2, 352.0], [50.3, 352.0], [50.4, 353.0], [50.5, 354.0], [50.6, 354.0], [50.7, 355.0], [50.8, 356.0], [50.9, 357.0], [51.0, 358.0], [51.1, 358.0], [51.2, 359.0], [51.3, 360.0], [51.4, 360.0], [51.5, 361.0], [51.6, 362.0], [51.7, 363.0], [51.8, 363.0], [51.9, 364.0], [52.0, 365.0], [52.1, 366.0], [52.2, 366.0], [52.3, 367.0], [52.4, 368.0], [52.5, 369.0], [52.6, 369.0], [52.7, 370.0], [52.8, 371.0], [52.9, 372.0], [53.0, 372.0], [53.1, 373.0], [53.2, 374.0], [53.3, 375.0], [53.4, 376.0], [53.5, 376.0], [53.6, 377.0], [53.7, 378.0], [53.8, 379.0], [53.9, 380.0], [54.0, 381.0], [54.1, 382.0], [54.2, 383.0], [54.3, 384.0], [54.4, 385.0], [54.5, 386.0], [54.6, 387.0], [54.7, 388.0], [54.8, 389.0], [54.9, 390.0], [55.0, 391.0], [55.1, 392.0], [55.2, 393.0], [55.3, 394.0], [55.4, 395.0], [55.5, 396.0], [55.6, 397.0], [55.7, 398.0], [55.8, 399.0], [55.9, 400.0], [56.0, 401.0], [56.1, 402.0], [56.2, 404.0], [56.3, 405.0], [56.4, 406.0], [56.5, 407.0], [56.6, 408.0], [56.7, 409.0], [56.8, 410.0], [56.9, 412.0], [57.0, 412.0], [57.1, 414.0], [57.2, 415.0], [57.3, 416.0], [57.4, 417.0], [57.5, 418.0], [57.6, 420.0], [57.7, 421.0], [57.8, 422.0], [57.9, 423.0], [58.0, 425.0], [58.1, 426.0], [58.2, 427.0], [58.3, 429.0], [58.4, 430.0], [58.5, 432.0], [58.6, 433.0], [58.7, 434.0], [58.8, 435.0], [58.9, 436.0], [59.0, 438.0], [59.1, 439.0], [59.2, 441.0], [59.3, 442.0], [59.4, 443.0], [59.5, 444.0], [59.6, 445.0], [59.7, 447.0], [59.8, 448.0], [59.9, 450.0], [60.0, 451.0], [60.1, 452.0], [60.2, 454.0], [60.3, 455.0], [60.4, 457.0], [60.5, 458.0], [60.6, 459.0], [60.7, 460.0], [60.8, 461.0], [60.9, 462.0], [61.0, 463.0], [61.1, 465.0], [61.2, 466.0], [61.3, 467.0], [61.4, 468.0], [61.5, 469.0], [61.6, 469.0], [61.7, 471.0], [61.8, 472.0], [61.9, 473.0], [62.0, 474.0], [62.1, 475.0], [62.2, 476.0], [62.3, 477.0], [62.4, 478.0], [62.5, 478.0], [62.6, 479.0], [62.7, 480.0], [62.8, 481.0], [62.9, 482.0], [63.0, 483.0], [63.1, 484.0], [63.2, 485.0], [63.3, 485.0], [63.4, 487.0], [63.5, 488.0], [63.6, 489.0], [63.7, 489.0], [63.8, 490.0], [63.9, 491.0], [64.0, 492.0], [64.1, 492.0], [64.2, 493.0], [64.3, 494.0], [64.4, 495.0], [64.5, 495.0], [64.6, 496.0], [64.7, 497.0], [64.8, 498.0], [64.9, 498.0], [65.0, 499.0], [65.1, 499.0], [65.2, 500.0], [65.3, 501.0], [65.4, 502.0], [65.5, 502.0], [65.6, 503.0], [65.7, 504.0], [65.8, 505.0], [65.9, 505.0], [66.0, 506.0], [66.1, 507.0], [66.2, 507.0], [66.3, 508.0], [66.4, 509.0], [66.5, 509.0], [66.6, 510.0], [66.7, 510.0], [66.8, 511.0], [66.9, 511.0], [67.0, 512.0], [67.1, 513.0], [67.2, 513.0], [67.3, 514.0], [67.4, 514.0], [67.5, 515.0], [67.6, 516.0], [67.7, 516.0], [67.8, 517.0], [67.9, 517.0], [68.0, 518.0], [68.1, 518.0], [68.2, 519.0], [68.3, 519.0], [68.4, 520.0], [68.5, 521.0], [68.6, 521.0], [68.7, 522.0], [68.8, 522.0], [68.9, 523.0], [69.0, 524.0], [69.1, 524.0], [69.2, 525.0], [69.3, 525.0], [69.4, 526.0], [69.5, 526.0], [69.6, 527.0], [69.7, 528.0], [69.8, 528.0], [69.9, 529.0], [70.0, 529.0], [70.1, 530.0], [70.2, 531.0], [70.3, 531.0], [70.4, 532.0], [70.5, 532.0], [70.6, 533.0], [70.7, 533.0], [70.8, 534.0], [70.9, 534.0], [71.0, 535.0], [71.1, 535.0], [71.2, 535.0], [71.3, 536.0], [71.4, 537.0], [71.5, 537.0], [71.6, 537.0], [71.7, 538.0], [71.8, 539.0], [71.9, 539.0], [72.0, 540.0], [72.1, 540.0], [72.2, 541.0], [72.3, 541.0], [72.4, 542.0], [72.5, 542.0], [72.6, 543.0], [72.7, 543.0], [72.8, 544.0], [72.9, 544.0], [73.0, 545.0], [73.1, 545.0], [73.2, 546.0], [73.3, 546.0], [73.4, 547.0], [73.5, 547.0], [73.6, 547.0], [73.7, 548.0], [73.8, 548.0], [73.9, 549.0], [74.0, 549.0], [74.1, 550.0], [74.2, 550.0], [74.3, 551.0], [74.4, 551.0], [74.5, 552.0], [74.6, 552.0], [74.7, 552.0], [74.8, 553.0], [74.9, 553.0], [75.0, 554.0], [75.1, 554.0], [75.2, 555.0], [75.3, 555.0], [75.4, 556.0], [75.5, 556.0], [75.6, 557.0], [75.7, 558.0], [75.8, 558.0], [75.9, 558.0], [76.0, 559.0], [76.1, 559.0], [76.2, 560.0], [76.3, 560.0], [76.4, 561.0], [76.5, 561.0], [76.6, 561.0], [76.7, 562.0], [76.8, 562.0], [76.9, 563.0], [77.0, 563.0], [77.1, 564.0], [77.2, 564.0], [77.3, 565.0], [77.4, 565.0], [77.5, 566.0], [77.6, 566.0], [77.7, 567.0], [77.8, 567.0], [77.9, 567.0], [78.0, 568.0], [78.1, 568.0], [78.2, 569.0], [78.3, 569.0], [78.4, 570.0], [78.5, 570.0], [78.6, 570.0], [78.7, 571.0], [78.8, 571.0], [78.9, 572.0], [79.0, 572.0], [79.1, 573.0], [79.2, 573.0], [79.3, 574.0], [79.4, 574.0], [79.5, 575.0], [79.6, 575.0], [79.7, 575.0], [79.8, 576.0], [79.9, 576.0], [80.0, 577.0], [80.1, 578.0], [80.2, 578.0], [80.3, 579.0], [80.4, 579.0], [80.5, 580.0], [80.6, 580.0], [80.7, 581.0], [80.8, 581.0], [80.9, 582.0], [81.0, 582.0], [81.1, 583.0], [81.2, 583.0], [81.3, 584.0], [81.4, 584.0], [81.5, 585.0], [81.6, 585.0], [81.7, 586.0], [81.8, 586.0], [81.9, 587.0], [82.0, 587.0], [82.1, 588.0], [82.2, 588.0], [82.3, 589.0], [82.4, 589.0], [82.5, 590.0], [82.6, 590.0], [82.7, 591.0], [82.8, 591.0], [82.9, 592.0], [83.0, 592.0], [83.1, 593.0], [83.2, 594.0], [83.3, 594.0], [83.4, 595.0], [83.5, 595.0], [83.6, 596.0], [83.7, 597.0], [83.8, 598.0], [83.9, 598.0], [84.0, 599.0], [84.1, 600.0], [84.2, 601.0], [84.3, 602.0], [84.4, 603.0], [84.5, 603.0], [84.6, 604.0], [84.7, 605.0], [84.8, 606.0], [84.9, 607.0], [85.0, 608.0], [85.1, 609.0], [85.2, 610.0], [85.3, 611.0], [85.4, 612.0], [85.5, 613.0], [85.6, 614.0], [85.7, 615.0], [85.8, 616.0], [85.9, 617.0], [86.0, 618.0], [86.1, 619.0], [86.2, 620.0], [86.3, 621.0], [86.4, 622.0], [86.5, 623.0], [86.6, 624.0], [86.7, 626.0], [86.8, 627.0], [86.9, 628.0], [87.0, 629.0], [87.1, 630.0], [87.2, 631.0], [87.3, 632.0], [87.4, 633.0], [87.5, 634.0], [87.6, 635.0], [87.7, 636.0], [87.8, 637.0], [87.9, 639.0], [88.0, 640.0], [88.1, 642.0], [88.2, 643.0], [88.3, 645.0], [88.4, 646.0], [88.5, 647.0], [88.6, 649.0], [88.7, 650.0], [88.8, 652.0], [88.9, 654.0], [89.0, 656.0], [89.1, 657.0], [89.2, 658.0], [89.3, 660.0], [89.4, 661.0], [89.5, 663.0], [89.6, 664.0], [89.7, 665.0], [89.8, 667.0], [89.9, 668.0], [90.0, 669.0], [90.1, 670.0], [90.2, 672.0], [90.3, 674.0], [90.4, 675.0], [90.5, 677.0], [90.6, 680.0], [90.7, 681.0], [90.8, 683.0], [90.9, 685.0], [91.0, 687.0], [91.1, 689.0], [91.2, 691.0], [91.3, 693.0], [91.4, 695.0], [91.5, 698.0], [91.6, 700.0], [91.7, 702.0], [91.8, 703.0], [91.9, 705.0], [92.0, 707.0], [92.1, 711.0], [92.2, 712.0], [92.3, 714.0], [92.4, 717.0], [92.5, 719.0], [92.6, 721.0], [92.7, 724.0], [92.8, 727.0], [92.9, 730.0], [93.0, 732.0], [93.1, 735.0], [93.2, 738.0], [93.3, 741.0], [93.4, 745.0], [93.5, 748.0], [93.6, 750.0], [93.7, 752.0], [93.8, 757.0], [93.9, 759.0], [94.0, 763.0], [94.1, 766.0], [94.2, 769.0], [94.3, 771.0], [94.4, 774.0], [94.5, 778.0], [94.6, 781.0], [94.7, 785.0], [94.8, 788.0], [94.9, 791.0], [95.0, 794.0], [95.1, 797.0], [95.2, 799.0], [95.3, 802.0], [95.4, 805.0], [95.5, 808.0], [95.6, 810.0], [95.7, 813.0], [95.8, 816.0], [95.9, 819.0], [96.0, 822.0], [96.1, 824.0], [96.2, 827.0], [96.3, 830.0], [96.4, 833.0], [96.5, 836.0], [96.6, 840.0], [96.7, 842.0], [96.8, 847.0], [96.9, 849.0], [97.0, 854.0], [97.1, 858.0], [97.2, 862.0], [97.3, 866.0], [97.4, 872.0], [97.5, 877.0], [97.6, 881.0], [97.7, 885.0], [97.8, 890.0], [97.9, 894.0], [98.0, 901.0], [98.1, 905.0], [98.2, 910.0], [98.3, 916.0], [98.4, 924.0], [98.5, 938.0], [98.6, 950.0], [98.7, 962.0], [98.8, 987.0], [98.9, 1012.0], [99.0, 1037.0], [99.1, 1068.0], [99.2, 1089.0], [99.3, 1121.0], [99.4, 1138.0], [99.5, 1154.0], [99.6, 1188.0], [99.7, 1279.0], [99.8, 1385.0], [99.9, 1717.0]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 8491.0, "series": [{"data": [[0.0, 1768.0], [600.0, 2150.0], [2500.0, 2.0], [700.0, 1029.0], [800.0, 786.0], [200.0, 8491.0], [900.0, 251.0], [1000.0, 110.0], [1100.0, 107.0], [300.0, 3967.0], [1200.0, 36.0], [1300.0, 19.0], [1400.0, 11.0], [1500.0, 11.0], [100.0, 1654.0], [400.0, 2628.0], [1600.0, 1.0], [1700.0, 8.0], [1800.0, 16.0], [1900.0, 3.0], [500.0, 5380.0]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2500.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 41.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 18549.0, "series": [{"data": [[0.0, 18549.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 9838.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 41.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 492.72259854435424, "minX": 1.77981384E12, "maxY": 500.0, "series": [{"data": [[1.77981384E12, 500.0], [1.7798139E12, 492.72259854435424]], "isOverall": false, "label": "Configurable Seckill Load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7798139E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 7.0, "minX": 1.0, "maxY": 904.3333333333334, "series": [{"data": [[3.0, 292.0], [5.0, 561.0], [6.0, 300.3333333333333], [8.0, 266.5], [11.0, 423.0], [12.0, 82.0], [13.0, 262.0], [15.0, 55.0], [16.0, 47.0], [20.0, 28.5], [22.0, 273.0], [26.0, 458.3333333333333], [27.0, 240.0], [28.0, 583.25], [29.0, 519.0], [30.0, 507.0], [31.0, 507.5], [33.0, 345.0], [37.0, 407.0], [39.0, 234.0], [41.0, 160.0], [40.0, 241.0], [43.0, 158.0], [42.0, 246.0], [45.0, 142.0], [44.0, 77.0], [47.0, 133.5], [51.0, 110.5], [50.0, 67.0], [53.0, 155.66666666666669], [55.0, 14.0], [54.0, 51.5], [63.0, 25.0], [62.0, 117.4], [66.0, 185.25], [65.0, 190.5], [64.0, 346.0], [71.0, 334.0], [69.0, 174.33333333333334], [68.0, 63.0], [74.0, 35.0], [79.0, 322.0], [78.0, 469.0], [77.0, 336.0], [76.0, 236.33333333333334], [83.0, 19.333333333333332], [80.0, 84.8], [87.0, 301.0], [86.0, 616.5], [85.0, 14.0], [84.0, 249.6], [90.0, 296.0], [95.0, 811.0], [99.0, 282.0], [98.0, 280.0], [97.0, 833.0], [96.0, 397.0], [103.0, 327.6666666666667], [102.0, 348.0], [100.0, 904.3333333333334], [106.0, 289.0], [104.0, 312.50000000000006], [110.0, 252.6], [111.0, 10.0], [109.0, 265.0], [115.0, 101.66666666666666], [118.0, 384.0], [117.0, 413.6666666666667], [123.0, 309.75], [122.0, 7.0], [121.0, 384.0], [120.0, 221.0], [126.0, 241.0], [125.0, 207.0], [135.0, 201.66666666666666], [133.0, 211.0], [132.0, 175.72727272727272], [131.0, 238.5], [129.0, 123.5], [143.0, 164.0], [141.0, 70.0], [142.0, 21.0], [139.0, 182.66666666666666], [137.0, 98.5], [136.0, 12.333333333333334], [151.0, 114.33333333333333], [150.0, 123.0], [149.0, 98.0], [147.0, 112.4], [144.0, 155.33333333333334], [159.0, 115.8], [158.0, 46.25], [156.0, 11.0], [167.0, 305.0], [166.0, 237.0], [165.0, 49.0], [164.0, 346.0], [163.0, 252.66666666666669], [162.0, 206.5], [161.0, 12.0], [175.0, 13.0], [174.0, 496.6], [173.0, 358.0], [172.0, 159.0], [170.0, 176.25], [169.0, 174.0], [168.0, 16.0], [183.0, 455.0], [182.0, 312.5], [179.0, 698.5], [181.0, 17.0], [178.0, 433.0], [177.0, 581.3333333333334], [190.0, 381.0], [189.0, 330.3333333333333], [188.0, 423.0], [184.0, 384.5], [186.0, 425.0], [199.0, 15.8], [198.0, 17.0], [197.0, 79.61538461538461], [196.0, 221.5], [194.0, 239.0], [193.0, 460.75], [192.0, 365.0], [207.0, 37.333333333333336], [205.0, 142.25], [201.0, 18.0], [200.0, 19.0], [202.0, 17.0], [212.0, 141.0], [213.0, 44.0], [209.0, 197.00000000000003], [208.0, 59.333333333333336], [222.0, 54.0], [220.0, 45.0], [217.0, 136.42857142857144], [216.0, 107.5], [230.0, 173.0], [227.0, 77.66666666666667], [225.0, 102.0], [224.0, 51.0], [234.0, 58.0], [232.0, 122.0], [255.0, 343.0], [259.0, 736.0], [269.0, 113.0], [268.0, 150.75], [267.0, 301.0], [265.0, 195.5], [264.0, 287.5], [262.0, 563.0], [261.0, 312.5], [258.0, 96.0], [257.0, 37.0], [286.0, 103.0], [287.0, 275.0], [285.0, 320.0], [283.0, 22.0], [282.0, 176.5], [281.0, 37.0], [279.0, 18.0], [276.0, 58.0], [277.0, 54.8], [275.0, 62.0], [300.0, 204.0], [296.0, 382.66666666666663], [295.0, 87.0], [294.0, 69.0], [292.0, 139.33333333333334], [291.0, 383.0], [289.0, 310.0], [288.0, 29.0], [318.0, 35.0], [317.0, 98.0], [315.0, 234.5], [313.0, 245.0], [310.0, 81.0], [314.0, 26.0], [309.0, 372.25], [308.0, 226.0], [307.0, 330.5], [304.0, 640.0], [330.0, 632.0], [326.0, 443.0], [325.0, 616.0], [324.0, 618.0], [323.0, 31.666666666666668], [321.0, 322.0], [339.0, 196.0], [349.0, 244.5], [347.0, 188.0], [345.0, 609.0], [343.0, 195.0], [340.0, 396.0], [338.0, 618.0], [337.0, 610.6666666666666], [336.0, 614.0], [367.0, 313.6666666666667], [366.0, 348.0], [365.0, 398.0], [362.0, 399.0], [360.0, 595.0], [354.0, 646.5], [353.0, 673.0], [383.0, 383.73770491803276], [382.0, 549.0], [380.0, 203.5], [379.0, 335.625], [374.0, 294.0], [373.0, 480.5], [371.0, 388.0], [372.0, 382.0], [392.0, 204.0], [398.0, 255.5], [395.0, 336.0], [394.0, 181.8], [393.0, 90.0], [391.0, 172.66666666666666], [390.0, 286.4], [389.0, 338.0], [387.0, 233.5], [384.0, 334.16], [402.0, 95.0], [414.0, 93.0], [415.0, 91.0], [412.0, 271.3333333333333], [411.0, 94.33333333333333], [410.0, 270.1111111111111], [407.0, 104.0], [405.0, 301.6666666666667], [404.0, 496.0], [401.0, 274.66666666666663], [400.0, 94.66666666666667], [419.0, 465.6666666666667], [430.0, 142.0], [429.0, 255.66666666666666], [426.0, 473.0], [425.0, 390.0], [423.0, 343.0], [420.0, 320.0], [418.0, 227.0], [416.0, 233.0], [447.0, 580.0], [445.0, 544.0], [441.0, 514.0], [440.0, 585.0], [435.0, 488.0], [434.0, 499.0], [433.0, 243.0], [463.0, 419.2857142857143], [462.0, 166.0], [459.0, 456.0], [457.0, 458.0], [456.0, 436.0], [454.0, 316.5], [453.0, 141.0], [452.0, 274.0], [450.0, 158.0], [477.0, 282.3333333333333], [479.0, 240.0], [476.0, 335.0], [467.0, 158.0], [465.0, 348.5], [466.0, 508.0], [474.0, 277.85714285714283], [473.0, 226.04761904761907], [472.0, 148.5], [471.0, 152.0], [469.0, 156.0], [468.0, 452.5], [492.0, 389.55172413793105], [495.0, 304.0], [494.0, 354.0], [493.0, 336.76190476190476], [491.0, 393.5384615384616], [490.0, 482.3793103448276], [488.0, 407.33333333333337], [486.0, 337.57575757575756], [485.0, 384.85], [483.0, 277.0294117647059], [480.0, 485.0], [482.0, 389.50833333333344], [500.0, 406.9819809860723], [499.0, 381.0666666666667], [496.0, 573.5483870967741], [498.0, 502.3703703703704], [1.0, 287.0]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}, {"data": [[492.89506824257836, 402.73431124243837]], "isOverall": false, "label": "POST /voucher-order/seckill/5-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 500.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2415.1666666666665, "minX": 1.77981384E12, "maxY": 124893.0, "series": [{"data": [[1.77981384E12, 2415.1666666666665], [1.7798139E12, 99451.83333333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77981384E12, 3033.0], [1.7798139E12, 124893.0]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7798139E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 380.56973293768544, "minX": 1.77981384E12, "maxY": 403.2725733227621, "series": [{"data": [[1.77981384E12, 380.56973293768544], [1.7798139E12, 403.2725733227621]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7798139E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 378.7462908011869, "minX": 1.77981384E12, "maxY": 402.84737335159036, "series": [{"data": [[1.77981384E12, 378.7462908011869], [1.7798139E12, 402.84737335159036]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7798139E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.77981384E12, "maxY": 85.39020771513358, "series": [{"data": [[1.77981384E12, 85.39020771513358], [1.7798139E12, 0.0]], "isOverall": false, "label": "POST /voucher-order/seckill/5", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7798139E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 6.0, "minX": 1.77981384E12, "maxY": 2595.0, "series": [{"data": [[1.77981384E12, 895.0], [1.7798139E12, 2595.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77981384E12, 830.0], [1.7798139E12, 634.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77981384E12, 882.0], [1.7798139E12, 907.9900000000016]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77981384E12, 859.0], [1.7798139E12, 719.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.77981384E12, 10.0], [1.7798139E12, 6.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77981384E12, 279.0], [1.7798139E12, 359.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7798139E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 36.0, "minX": 174.0, "maxY": 568.5, "series": [{"data": [[670.0, 223.0], [732.0, 269.5], [816.0, 388.5], [820.0, 568.5], [834.0, 421.0], [890.0, 223.0], [920.0, 189.0], [903.0, 499.0], [928.0, 420.0], [985.0, 469.0], [1002.0, 540.0], [999.0, 552.0], [1072.0, 394.0], [1059.0, 384.0], [1142.0, 331.0], [1194.0, 339.5], [1267.0, 299.0], [1220.0, 276.5], [1266.0, 342.0], [1218.0, 348.0], [1291.0, 271.0], [1310.0, 293.5], [1369.0, 299.0], [1348.0, 326.5], [1432.0, 267.0], [174.0, 36.0], [335.0, 219.0], [500.0, 358.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1432.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 32.0, "minX": 174.0, "maxY": 563.5, "series": [{"data": [[670.0, 221.5], [732.0, 267.5], [816.0, 387.0], [820.0, 563.5], [834.0, 419.5], [890.0, 222.5], [920.0, 189.0], [903.0, 499.0], [928.0, 420.0], [985.0, 469.0], [1002.0, 539.0], [999.0, 552.0], [1072.0, 394.0], [1059.0, 384.0], [1142.0, 330.0], [1194.0, 339.5], [1267.0, 298.0], [1220.0, 276.0], [1266.0, 342.0], [1218.0, 348.0], [1291.0, 270.0], [1310.0, 293.0], [1369.0, 298.0], [1348.0, 326.0], [1432.0, 267.0], [174.0, 32.0], [335.0, 219.0], [500.0, 356.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 1432.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 12.466666666666667, "minX": 1.77981384E12, "maxY": 461.3333333333333, "series": [{"data": [[1.77981384E12, 12.466666666666667], [1.7798139E12, 461.3333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7798139E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 11.233333333333333, "minX": 1.77981384E12, "maxY": 462.56666666666666, "series": [{"data": [[1.77981384E12, 11.233333333333333], [1.7798139E12, 462.56666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.7798139E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 11.233333333333333, "minX": 1.77981384E12, "maxY": 462.56666666666666, "series": [{"data": [[1.77981384E12, 11.233333333333333], [1.7798139E12, 462.56666666666666]], "isOverall": false, "label": "POST /voucher-order/seckill/5-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7798139E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 11.233333333333333, "minX": 1.77981384E12, "maxY": 462.56666666666666, "series": [{"data": [[1.77981384E12, 11.233333333333333], [1.7798139E12, 462.56666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.7798139E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 28800000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

