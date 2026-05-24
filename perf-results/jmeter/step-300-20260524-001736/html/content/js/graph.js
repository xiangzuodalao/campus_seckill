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
        data: {"result": {"minY": 215.0, "minX": 0.0, "maxY": 1144.0, "series": [{"data": [[0.0, 215.0], [0.1, 215.0], [0.2, 215.0], [0.3, 217.0], [0.4, 217.0], [0.5, 217.0], [0.6, 217.0], [0.7, 217.0], [0.8, 217.0], [0.9, 229.0], [1.0, 229.0], [1.1, 229.0], [1.2, 232.0], [1.3, 232.0], [1.4, 232.0], [1.5, 237.0], [1.6, 237.0], [1.7, 237.0], [1.8, 238.0], [1.9, 238.0], [2.0, 238.0], [2.1, 238.0], [2.2, 238.0], [2.3, 240.0], [2.4, 240.0], [2.5, 240.0], [2.6, 243.0], [2.7, 243.0], [2.8, 243.0], [2.9, 252.0], [3.0, 252.0], [3.1, 252.0], [3.2, 266.0], [3.3, 266.0], [3.4, 266.0], [3.5, 272.0], [3.6, 272.0], [3.7, 272.0], [3.8, 275.0], [3.9, 275.0], [4.0, 280.0], [4.1, 280.0], [4.2, 280.0], [4.3, 281.0], [4.4, 281.0], [4.5, 281.0], [4.6, 287.0], [4.7, 287.0], [4.8, 287.0], [4.9, 293.0], [5.0, 293.0], [5.1, 293.0], [5.2, 331.0], [5.3, 331.0], [5.4, 331.0], [5.5, 340.0], [5.6, 340.0], [5.7, 340.0], [5.8, 353.0], [5.9, 353.0], [6.0, 364.0], [6.1, 364.0], [6.2, 364.0], [6.3, 365.0], [6.4, 365.0], [6.5, 365.0], [6.6, 365.0], [6.7, 365.0], [6.8, 365.0], [6.9, 374.0], [7.0, 374.0], [7.1, 374.0], [7.2, 378.0], [7.3, 378.0], [7.4, 378.0], [7.5, 394.0], [7.6, 394.0], [7.7, 394.0], [7.8, 395.0], [7.9, 395.0], [8.0, 397.0], [8.1, 397.0], [8.2, 397.0], [8.3, 399.0], [8.4, 399.0], [8.5, 399.0], [8.6, 407.0], [8.7, 407.0], [8.8, 407.0], [8.9, 410.0], [9.0, 410.0], [9.1, 410.0], [9.2, 417.0], [9.3, 417.0], [9.4, 417.0], [9.5, 419.0], [9.6, 419.0], [9.7, 419.0], [9.8, 422.0], [9.9, 422.0], [10.0, 422.0], [10.1, 422.0], [10.2, 422.0], [10.3, 422.0], [10.4, 422.0], [10.5, 422.0], [10.6, 425.0], [10.7, 425.0], [10.8, 425.0], [10.9, 444.0], [11.0, 444.0], [11.1, 444.0], [11.2, 444.0], [11.3, 444.0], [11.4, 444.0], [11.5, 455.0], [11.6, 455.0], [11.7, 455.0], [11.8, 455.0], [11.9, 455.0], [12.0, 455.0], [12.1, 461.0], [12.2, 461.0], [12.3, 463.0], [12.4, 463.0], [12.5, 463.0], [12.6, 465.0], [12.7, 465.0], [12.8, 465.0], [12.9, 503.0], [13.0, 503.0], [13.1, 503.0], [13.2, 510.0], [13.3, 510.0], [13.4, 510.0], [13.5, 515.0], [13.6, 515.0], [13.7, 515.0], [13.8, 520.0], [13.9, 520.0], [14.0, 520.0], [14.1, 523.0], [14.2, 523.0], [14.3, 524.0], [14.4, 524.0], [14.5, 524.0], [14.6, 526.0], [14.7, 526.0], [14.8, 526.0], [14.9, 529.0], [15.0, 529.0], [15.1, 529.0], [15.2, 530.0], [15.3, 530.0], [15.4, 530.0], [15.5, 536.0], [15.6, 536.0], [15.7, 536.0], [15.8, 544.0], [15.9, 544.0], [16.0, 544.0], [16.1, 546.0], [16.2, 546.0], [16.3, 546.0], [16.4, 546.0], [16.5, 546.0], [16.6, 554.0], [16.7, 554.0], [16.8, 554.0], [16.9, 558.0], [17.0, 558.0], [17.1, 558.0], [17.2, 561.0], [17.3, 561.0], [17.4, 561.0], [17.5, 561.0], [17.6, 561.0], [17.7, 561.0], [17.8, 569.0], [17.9, 569.0], [18.0, 569.0], [18.1, 581.0], [18.2, 581.0], [18.3, 582.0], [18.4, 582.0], [18.5, 582.0], [18.6, 590.0], [18.7, 590.0], [18.8, 590.0], [18.9, 597.0], [19.0, 597.0], [19.1, 597.0], [19.2, 602.0], [19.3, 602.0], [19.4, 602.0], [19.5, 606.0], [19.6, 606.0], [19.7, 606.0], [19.8, 606.0], [19.9, 606.0], [20.0, 606.0], [20.1, 614.0], [20.2, 614.0], [20.3, 618.0], [20.4, 618.0], [20.5, 618.0], [20.6, 619.0], [20.7, 619.0], [20.8, 619.0], [20.9, 619.0], [21.0, 619.0], [21.1, 619.0], [21.2, 621.0], [21.3, 621.0], [21.4, 621.0], [21.5, 622.0], [21.6, 622.0], [21.7, 622.0], [21.8, 623.0], [21.9, 623.0], [22.0, 623.0], [22.1, 625.0], [22.2, 625.0], [22.3, 625.0], [22.4, 625.0], [22.5, 625.0], [22.6, 626.0], [22.7, 626.0], [22.8, 626.0], [22.9, 626.0], [23.0, 626.0], [23.1, 626.0], [23.2, 628.0], [23.3, 628.0], [23.4, 628.0], [23.5, 629.0], [23.6, 629.0], [23.7, 629.0], [23.8, 631.0], [23.9, 631.0], [24.0, 631.0], [24.1, 631.0], [24.2, 631.0], [24.3, 633.0], [24.4, 633.0], [24.5, 633.0], [24.6, 633.0], [24.7, 633.0], [24.8, 633.0], [24.9, 634.0], [25.0, 634.0], [25.1, 634.0], [25.2, 636.0], [25.3, 636.0], [25.4, 636.0], [25.5, 638.0], [25.6, 638.0], [25.7, 638.0], [25.8, 640.0], [25.9, 640.0], [26.0, 640.0], [26.1, 641.0], [26.2, 641.0], [26.3, 641.0], [26.4, 641.0], [26.5, 641.0], [26.6, 643.0], [26.7, 643.0], [26.8, 643.0], [26.9, 647.0], [27.0, 647.0], [27.1, 647.0], [27.2, 648.0], [27.3, 648.0], [27.4, 648.0], [27.5, 649.0], [27.6, 649.0], [27.7, 649.0], [27.8, 651.0], [27.9, 651.0], [28.0, 651.0], [28.1, 651.0], [28.2, 651.0], [28.3, 655.0], [28.4, 655.0], [28.5, 655.0], [28.6, 655.0], [28.7, 655.0], [28.8, 655.0], [28.9, 656.0], [29.0, 656.0], [29.1, 656.0], [29.2, 657.0], [29.3, 657.0], [29.4, 657.0], [29.5, 659.0], [29.6, 659.0], [29.7, 659.0], [29.8, 660.0], [29.9, 660.0], [30.0, 661.0], [30.1, 661.0], [30.2, 661.0], [30.3, 661.0], [30.4, 661.0], [30.5, 661.0], [30.6, 661.0], [30.7, 661.0], [30.8, 661.0], [30.9, 664.0], [31.0, 664.0], [31.1, 664.0], [31.2, 664.0], [31.3, 664.0], [31.4, 664.0], [31.5, 664.0], [31.6, 664.0], [31.7, 664.0], [31.8, 664.0], [31.9, 664.0], [32.0, 665.0], [32.1, 665.0], [32.2, 665.0], [32.3, 666.0], [32.4, 666.0], [32.5, 666.0], [32.6, 668.0], [32.7, 668.0], [32.8, 668.0], [32.9, 668.0], [33.0, 668.0], [33.1, 668.0], [33.2, 673.0], [33.3, 673.0], [33.4, 673.0], [33.5, 674.0], [33.6, 674.0], [33.7, 674.0], [33.8, 674.0], [33.9, 674.0], [34.0, 675.0], [34.1, 675.0], [34.2, 675.0], [34.3, 676.0], [34.4, 676.0], [34.5, 676.0], [34.6, 677.0], [34.7, 677.0], [34.8, 677.0], [34.9, 680.0], [35.0, 680.0], [35.1, 680.0], [35.2, 681.0], [35.3, 681.0], [35.4, 681.0], [35.5, 682.0], [35.6, 682.0], [35.7, 682.0], [35.8, 683.0], [35.9, 683.0], [36.0, 685.0], [36.1, 685.0], [36.2, 685.0], [36.3, 686.0], [36.4, 686.0], [36.5, 686.0], [36.6, 686.0], [36.7, 686.0], [36.8, 686.0], [36.9, 687.0], [37.0, 687.0], [37.1, 687.0], [37.2, 689.0], [37.3, 689.0], [37.4, 689.0], [37.5, 690.0], [37.6, 690.0], [37.7, 690.0], [37.8, 691.0], [37.9, 691.0], [38.0, 691.0], [38.1, 691.0], [38.2, 691.0], [38.3, 693.0], [38.4, 693.0], [38.5, 693.0], [38.6, 693.0], [38.7, 693.0], [38.8, 693.0], [38.9, 694.0], [39.0, 694.0], [39.1, 694.0], [39.2, 695.0], [39.3, 695.0], [39.4, 695.0], [39.5, 695.0], [39.6, 695.0], [39.7, 695.0], [39.8, 696.0], [39.9, 696.0], [40.0, 696.0], [40.1, 696.0], [40.2, 696.0], [40.3, 698.0], [40.4, 698.0], [40.5, 698.0], [40.6, 699.0], [40.7, 699.0], [40.8, 699.0], [40.9, 699.0], [41.0, 699.0], [41.1, 699.0], [41.2, 699.0], [41.3, 699.0], [41.4, 699.0], [41.5, 699.0], [41.6, 699.0], [41.7, 699.0], [41.8, 699.0], [41.9, 699.0], [42.0, 699.0], [42.1, 699.0], [42.2, 699.0], [42.3, 699.0], [42.4, 699.0], [42.5, 699.0], [42.6, 702.0], [42.7, 702.0], [42.8, 702.0], [42.9, 705.0], [43.0, 705.0], [43.1, 705.0], [43.2, 706.0], [43.3, 706.0], [43.4, 706.0], [43.5, 707.0], [43.6, 707.0], [43.7, 707.0], [43.8, 707.0], [43.9, 707.0], [44.0, 707.0], [44.1, 707.0], [44.2, 707.0], [44.3, 708.0], [44.4, 708.0], [44.5, 708.0], [44.6, 709.0], [44.7, 709.0], [44.8, 709.0], [44.9, 709.0], [45.0, 709.0], [45.1, 709.0], [45.2, 710.0], [45.3, 710.0], [45.4, 710.0], [45.5, 710.0], [45.6, 710.0], [45.7, 710.0], [45.8, 713.0], [45.9, 713.0], [46.0, 714.0], [46.1, 714.0], [46.2, 714.0], [46.3, 714.0], [46.4, 714.0], [46.5, 714.0], [46.6, 715.0], [46.7, 715.0], [46.8, 715.0], [46.9, 715.0], [47.0, 715.0], [47.1, 715.0], [47.2, 715.0], [47.3, 715.0], [47.4, 715.0], [47.5, 716.0], [47.6, 716.0], [47.7, 716.0], [47.8, 719.0], [47.9, 719.0], [48.0, 719.0], [48.1, 719.0], [48.2, 719.0], [48.3, 721.0], [48.4, 721.0], [48.5, 721.0], [48.6, 722.0], [48.7, 722.0], [48.8, 722.0], [48.9, 723.0], [49.0, 723.0], [49.1, 723.0], [49.2, 723.0], [49.3, 723.0], [49.4, 723.0], [49.5, 724.0], [49.6, 724.0], [49.7, 724.0], [49.8, 726.0], [49.9, 726.0], [50.0, 726.0], [50.1, 726.0], [50.2, 726.0], [50.3, 726.0], [50.4, 726.0], [50.5, 726.0], [50.6, 728.0], [50.7, 728.0], [50.8, 728.0], [50.9, 730.0], [51.0, 730.0], [51.1, 730.0], [51.2, 732.0], [51.3, 732.0], [51.4, 732.0], [51.5, 732.0], [51.6, 732.0], [51.7, 732.0], [51.8, 734.0], [51.9, 734.0], [52.0, 737.0], [52.1, 737.0], [52.2, 737.0], [52.3, 738.0], [52.4, 738.0], [52.5, 738.0], [52.6, 739.0], [52.7, 739.0], [52.8, 739.0], [52.9, 739.0], [53.0, 739.0], [53.1, 739.0], [53.2, 742.0], [53.3, 742.0], [53.4, 742.0], [53.5, 744.0], [53.6, 744.0], [53.7, 744.0], [53.8, 744.0], [53.9, 744.0], [54.0, 745.0], [54.1, 745.0], [54.2, 745.0], [54.3, 745.0], [54.4, 745.0], [54.5, 745.0], [54.6, 747.0], [54.7, 747.0], [54.8, 747.0], [54.9, 747.0], [55.0, 747.0], [55.1, 747.0], [55.2, 749.0], [55.3, 749.0], [55.4, 749.0], [55.5, 750.0], [55.6, 750.0], [55.7, 750.0], [55.8, 751.0], [55.9, 751.0], [56.0, 752.0], [56.1, 752.0], [56.2, 752.0], [56.3, 752.0], [56.4, 752.0], [56.5, 752.0], [56.6, 754.0], [56.7, 754.0], [56.8, 754.0], [56.9, 754.0], [57.0, 754.0], [57.1, 754.0], [57.2, 758.0], [57.3, 758.0], [57.4, 758.0], [57.5, 763.0], [57.6, 763.0], [57.7, 763.0], [57.8, 765.0], [57.9, 765.0], [58.0, 767.0], [58.1, 767.0], [58.2, 767.0], [58.3, 768.0], [58.4, 768.0], [58.5, 768.0], [58.6, 769.0], [58.7, 769.0], [58.8, 769.0], [58.9, 770.0], [59.0, 770.0], [59.1, 770.0], [59.2, 770.0], [59.3, 770.0], [59.4, 770.0], [59.5, 772.0], [59.6, 772.0], [59.7, 772.0], [59.8, 772.0], [59.9, 772.0], [60.0, 773.0], [60.1, 773.0], [60.2, 773.0], [60.3, 774.0], [60.4, 774.0], [60.5, 774.0], [60.6, 774.0], [60.7, 774.0], [60.8, 774.0], [60.9, 775.0], [61.0, 775.0], [61.1, 775.0], [61.2, 776.0], [61.3, 776.0], [61.4, 776.0], [61.5, 777.0], [61.6, 777.0], [61.7, 777.0], [61.8, 778.0], [61.9, 778.0], [62.0, 778.0], [62.1, 778.0], [62.2, 778.0], [62.3, 782.0], [62.4, 782.0], [62.5, 782.0], [62.6, 784.0], [62.7, 784.0], [62.8, 784.0], [62.9, 784.0], [63.0, 784.0], [63.1, 784.0], [63.2, 785.0], [63.3, 785.0], [63.4, 785.0], [63.5, 786.0], [63.6, 786.0], [63.7, 786.0], [63.8, 787.0], [63.9, 787.0], [64.0, 790.0], [64.1, 790.0], [64.2, 790.0], [64.3, 791.0], [64.4, 791.0], [64.5, 791.0], [64.6, 795.0], [64.7, 795.0], [64.8, 795.0], [64.9, 795.0], [65.0, 795.0], [65.1, 795.0], [65.2, 797.0], [65.3, 797.0], [65.4, 797.0], [65.5, 797.0], [65.6, 797.0], [65.7, 797.0], [65.8, 798.0], [65.9, 798.0], [66.0, 799.0], [66.1, 799.0], [66.2, 799.0], [66.3, 803.0], [66.4, 803.0], [66.5, 803.0], [66.6, 805.0], [66.7, 805.0], [66.8, 805.0], [66.9, 806.0], [67.0, 806.0], [67.1, 806.0], [67.2, 807.0], [67.3, 807.0], [67.4, 807.0], [67.5, 809.0], [67.6, 809.0], [67.7, 809.0], [67.8, 810.0], [67.9, 810.0], [68.0, 810.0], [68.1, 810.0], [68.2, 810.0], [68.3, 811.0], [68.4, 811.0], [68.5, 811.0], [68.6, 818.0], [68.7, 818.0], [68.8, 818.0], [68.9, 827.0], [69.0, 827.0], [69.1, 827.0], [69.2, 844.0], [69.3, 844.0], [69.4, 844.0], [69.5, 849.0], [69.6, 849.0], [69.7, 849.0], [69.8, 858.0], [69.9, 858.0], [70.0, 863.0], [70.1, 863.0], [70.2, 863.0], [70.3, 864.0], [70.4, 864.0], [70.5, 864.0], [70.6, 869.0], [70.7, 869.0], [70.8, 869.0], [70.9, 877.0], [71.0, 877.0], [71.1, 877.0], [71.2, 877.0], [71.3, 877.0], [71.4, 877.0], [71.5, 884.0], [71.6, 884.0], [71.7, 884.0], [71.8, 894.0], [71.9, 894.0], [72.0, 897.0], [72.1, 897.0], [72.2, 897.0], [72.3, 900.0], [72.4, 900.0], [72.5, 900.0], [72.6, 902.0], [72.7, 902.0], [72.8, 902.0], [72.9, 903.0], [73.0, 903.0], [73.1, 903.0], [73.2, 907.0], [73.3, 907.0], [73.4, 907.0], [73.5, 907.0], [73.6, 907.0], [73.7, 907.0], [73.8, 907.0], [73.9, 907.0], [74.0, 907.0], [74.1, 909.0], [74.2, 909.0], [74.3, 910.0], [74.4, 910.0], [74.5, 910.0], [74.6, 911.0], [74.7, 911.0], [74.8, 911.0], [74.9, 914.0], [75.0, 914.0], [75.1, 914.0], [75.2, 918.0], [75.3, 918.0], [75.4, 918.0], [75.5, 919.0], [75.6, 919.0], [75.7, 919.0], [75.8, 922.0], [75.9, 922.0], [76.0, 922.0], [76.1, 923.0], [76.2, 923.0], [76.3, 924.0], [76.4, 924.0], [76.5, 924.0], [76.6, 925.0], [76.7, 925.0], [76.8, 925.0], [76.9, 927.0], [77.0, 927.0], [77.1, 927.0], [77.2, 931.0], [77.3, 931.0], [77.4, 931.0], [77.5, 939.0], [77.6, 939.0], [77.7, 939.0], [77.8, 941.0], [77.9, 941.0], [78.0, 941.0], [78.1, 945.0], [78.2, 945.0], [78.3, 957.0], [78.4, 957.0], [78.5, 957.0], [78.6, 959.0], [78.7, 959.0], [78.8, 959.0], [78.9, 961.0], [79.0, 961.0], [79.1, 961.0], [79.2, 967.0], [79.3, 967.0], [79.4, 967.0], [79.5, 973.0], [79.6, 973.0], [79.7, 973.0], [79.8, 973.0], [79.9, 973.0], [80.0, 973.0], [80.1, 975.0], [80.2, 975.0], [80.3, 976.0], [80.4, 976.0], [80.5, 976.0], [80.6, 977.0], [80.7, 977.0], [80.8, 977.0], [80.9, 978.0], [81.0, 978.0], [81.1, 978.0], [81.2, 980.0], [81.3, 980.0], [81.4, 980.0], [81.5, 981.0], [81.6, 981.0], [81.7, 981.0], [81.8, 984.0], [81.9, 984.0], [82.0, 984.0], [82.1, 985.0], [82.2, 985.0], [82.3, 986.0], [82.4, 986.0], [82.5, 986.0], [82.6, 989.0], [82.7, 989.0], [82.8, 989.0], [82.9, 990.0], [83.0, 990.0], [83.1, 990.0], [83.2, 994.0], [83.3, 994.0], [83.4, 994.0], [83.5, 995.0], [83.6, 995.0], [83.7, 995.0], [83.8, 996.0], [83.9, 996.0], [84.0, 996.0], [84.1, 1001.0], [84.2, 1001.0], [84.3, 1001.0], [84.4, 1001.0], [84.5, 1001.0], [84.6, 1006.0], [84.7, 1006.0], [84.8, 1006.0], [84.9, 1011.0], [85.0, 1011.0], [85.1, 1011.0], [85.2, 1011.0], [85.3, 1011.0], [85.4, 1011.0], [85.5, 1015.0], [85.6, 1015.0], [85.7, 1015.0], [85.8, 1016.0], [85.9, 1016.0], [86.0, 1016.0], [86.1, 1016.0], [86.2, 1016.0], [86.3, 1019.0], [86.4, 1019.0], [86.5, 1019.0], [86.6, 1021.0], [86.7, 1021.0], [86.8, 1021.0], [86.9, 1023.0], [87.0, 1023.0], [87.1, 1023.0], [87.2, 1024.0], [87.3, 1024.0], [87.4, 1024.0], [87.5, 1027.0], [87.6, 1027.0], [87.7, 1027.0], [87.8, 1027.0], [87.9, 1027.0], [88.0, 1027.0], [88.1, 1030.0], [88.2, 1030.0], [88.3, 1031.0], [88.4, 1031.0], [88.5, 1031.0], [88.6, 1045.0], [88.7, 1045.0], [88.8, 1045.0], [88.9, 1048.0], [89.0, 1048.0], [89.1, 1048.0], [89.2, 1049.0], [89.3, 1049.0], [89.4, 1049.0], [89.5, 1049.0], [89.6, 1049.0], [89.7, 1049.0], [89.8, 1052.0], [89.9, 1052.0], [90.0, 1052.0], [90.1, 1054.0], [90.2, 1054.0], [90.3, 1056.0], [90.4, 1056.0], [90.5, 1056.0], [90.6, 1058.0], [90.7, 1058.0], [90.8, 1058.0], [90.9, 1059.0], [91.0, 1059.0], [91.1, 1059.0], [91.2, 1059.0], [91.3, 1059.0], [91.4, 1059.0], [91.5, 1060.0], [91.6, 1060.0], [91.7, 1060.0], [91.8, 1061.0], [91.9, 1061.0], [92.0, 1061.0], [92.1, 1062.0], [92.2, 1062.0], [92.3, 1064.0], [92.4, 1064.0], [92.5, 1064.0], [92.6, 1067.0], [92.7, 1067.0], [92.8, 1067.0], [92.9, 1069.0], [93.0, 1069.0], [93.1, 1069.0], [93.2, 1069.0], [93.3, 1069.0], [93.4, 1069.0], [93.5, 1079.0], [93.6, 1079.0], [93.7, 1079.0], [93.8, 1079.0], [93.9, 1079.0], [94.0, 1079.0], [94.1, 1081.0], [94.2, 1081.0], [94.3, 1082.0], [94.4, 1082.0], [94.5, 1082.0], [94.6, 1087.0], [94.7, 1087.0], [94.8, 1087.0], [94.9, 1089.0], [95.0, 1089.0], [95.1, 1089.0], [95.2, 1096.0], [95.3, 1096.0], [95.4, 1096.0], [95.5, 1098.0], [95.6, 1098.0], [95.7, 1098.0], [95.8, 1099.0], [95.9, 1099.0], [96.0, 1099.0], [96.1, 1102.0], [96.2, 1102.0], [96.3, 1102.0], [96.4, 1102.0], [96.5, 1102.0], [96.6, 1106.0], [96.7, 1106.0], [96.8, 1106.0], [96.9, 1108.0], [97.0, 1108.0], [97.1, 1108.0], [97.2, 1108.0], [97.3, 1108.0], [97.4, 1108.0], [97.5, 1110.0], [97.6, 1110.0], [97.7, 1110.0], [97.8, 1111.0], [97.9, 1111.0], [98.0, 1111.0], [98.1, 1112.0], [98.2, 1112.0], [98.3, 1115.0], [98.4, 1115.0], [98.5, 1115.0], [98.6, 1122.0], [98.7, 1122.0], [98.8, 1122.0], [98.9, 1133.0], [99.0, 1133.0], [99.1, 1133.0], [99.2, 1135.0], [99.3, 1135.0], [99.4, 1135.0], [99.5, 1138.0], [99.6, 1138.0], [99.7, 1138.0], [99.8, 1144.0], [99.9, 1144.0], [100.0, 1144.0]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 12.0, "minX": 200.0, "maxY": 83.0, "series": [{"data": [[1100.0, 14.0], [300.0, 12.0], [600.0, 82.0], [700.0, 83.0], [200.0, 18.0], [400.0, 15.0], [800.0, 21.0], [900.0, 41.0], [500.0, 22.0], [1000.0, 42.0]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 45.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 305.0, "series": [{"data": [[0.0, 45.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 305.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 196.17428571428576, "minX": 1.77955302E12, "maxY": 196.17428571428576, "series": [{"data": [[1.77955302E12, 196.17428571428576]], "isOverall": false, "label": "Configurable Seckill Load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77955302E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 395.0, "minX": 8.0, "maxY": 1144.0, "series": [{"data": [[8.0, 1144.0], [10.0, 1115.5], [12.0, 1138.0], [15.0, 1069.0], [16.0, 1133.0], [17.0, 1099.2222222222222], [19.0, 1111.0], [21.0, 1023.5], [23.0, 1081.0], [24.0, 1064.0], [25.0, 983.0], [26.0, 1089.0], [30.0, 1057.5], [31.0, 823.0], [35.0, 777.0], [34.0, 929.0], [37.0, 773.0], [36.0, 636.0], [42.0, 900.0], [47.0, 884.0], [46.0, 734.0], [49.0, 1051.5], [48.0, 1087.0], [51.0, 1023.0], [52.0, 1074.0], [55.0, 990.0], [54.0, 1067.0], [57.0, 726.0], [58.0, 569.0], [63.0, 1060.0], [67.0, 455.0], [66.0, 544.0], [70.0, 690.6923076923077], [68.0, 985.0], [75.0, 546.0], [73.0, 560.5], [79.0, 709.5], [78.0, 856.5], [76.0, 721.0], [81.0, 794.5], [80.0, 509.5], [87.0, 871.0], [85.0, 419.0], [91.0, 515.0], [89.0, 395.0], [88.0, 510.0], [94.0, 536.5], [92.0, 993.5], [97.0, 879.0], [102.0, 980.0], [101.0, 1001.0], [107.0, 1013.0], [106.0, 683.0], [105.0, 952.0], [111.0, 807.6666666666666], [110.0, 686.0], [108.0, 918.0], [115.0, 724.5], [119.0, 646.0], [116.0, 1021.0], [123.0, 960.0], [127.0, 813.2], [126.0, 966.0], [124.0, 1011.0], [125.0, 977.0], [134.0, 967.0], [130.0, 641.0], [129.0, 951.5], [142.0, 984.0], [140.0, 989.0], [137.0, 971.5], [136.0, 935.0], [139.0, 907.0], [150.0, 888.0], [148.0, 902.3333333333334], [145.0, 924.0], [144.0, 854.5], [157.0, 863.0], [155.0, 877.6], [195.0, 844.0], [223.0, 807.2], [230.0, 807.5], [228.0, 797.0], [225.0, 778.0], [224.0, 798.3333333333334], [240.0, 799.0], [271.0, 772.6666666666666], [273.0, 695.0], [275.0, 685.0], [276.0, 732.0], [278.0, 803.0], [281.0, 765.0], [284.0, 733.5], [286.0, 773.5454545454546], [285.0, 748.0], [300.0, 435.8846153846154], [298.0, 590.0], [297.0, 654.0], [296.0, 645.0], [295.0, 673.25], [294.0, 677.4074074074073], [292.0, 728.2857142857143], [290.0, 710.0], [288.0, 740.2608695652174], [291.0, 737.0]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}, {"data": [[196.17428571428576, 742.6371428571426]], "isOverall": false, "label": "POST /voucher-order/seckill/2-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 300.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 1254.1666666666667, "minX": 1.77955302E12, "maxY": 1569.1666666666667, "series": [{"data": [[1.77955302E12, 1254.1666666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.77955302E12, 1569.1666666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77955302E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 742.6371428571426, "minX": 1.77955302E12, "maxY": 742.6371428571426, "series": [{"data": [[1.77955302E12, 742.6371428571426]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77955302E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 738.2399999999998, "minX": 1.77955302E12, "maxY": 738.2399999999998, "series": [{"data": [[1.77955302E12, 738.2399999999998]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77955302E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 90.38285714285718, "minX": 1.77955302E12, "maxY": 90.38285714285718, "series": [{"data": [[1.77955302E12, 90.38285714285718]], "isOverall": false, "label": "POST /voucher-order/seckill/2", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77955302E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 215.0, "minX": 1.77955302E12, "maxY": 1144.0, "series": [{"data": [[1.77955302E12, 1144.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.77955302E12, 1053.8000000000002]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.77955302E12, 1133.98]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.77955302E12, 1092.1499999999999]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.77955302E12, 215.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.77955302E12, 726.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77955302E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 707.5, "minX": 44.0, "maxY": 1074.0, "series": [{"data": [[306.0, 707.5], [44.0, 1074.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 306.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 702.0, "minX": 44.0, "maxY": 1073.0, "series": [{"data": [[306.0, 702.0], [44.0, 1073.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 306.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 5.833333333333333, "minX": 1.77955302E12, "maxY": 5.833333333333333, "series": [{"data": [[1.77955302E12, 5.833333333333333]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77955302E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 5.833333333333333, "minX": 1.77955302E12, "maxY": 5.833333333333333, "series": [{"data": [[1.77955302E12, 5.833333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.77955302E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 5.833333333333333, "minX": 1.77955302E12, "maxY": 5.833333333333333, "series": [{"data": [[1.77955302E12, 5.833333333333333]], "isOverall": false, "label": "POST /voucher-order/seckill/2-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77955302E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 5.833333333333333, "minX": 1.77955302E12, "maxY": 5.833333333333333, "series": [{"data": [[1.77955302E12, 5.833333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.77955302E12, "title": "Total Transactions Per Second"}},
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

