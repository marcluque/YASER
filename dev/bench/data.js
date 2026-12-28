window.BENCHMARK_DATA = {
  "lastUpdate": 1798490826170,
  "repoUrl": "https://github.com/marcluque/YASER",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "fb90c74c187a84072eae1e0e78747d80ad907091",
          "message": "Fix debug ASAN build exclusion",
          "timestamp": "2025-10-04T01:22:23+02:00",
          "tree_id": "790b5353d15735b69ea35baa137c4da5361289ab",
          "url": "https://github.com/marcluque/YASER/commit/fb90c74c187a84072eae1e0e78747d80ad907091"
        },
        "date": 1759534201064,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 179.77751119723945,
            "unit": "ns/iter",
            "extra": "iterations: 3886672\ncpu: 179.7359617688346 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 556.4001172723391,
            "unit": "ns/iter",
            "extra": "iterations: 1267136\ncpu: 556.2773664389616 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111175.58475540398,
            "unit": "ns/iter",
            "extra": "iterations: 6153\ncpu: 111167.51389566067 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1612693.153318055,
            "unit": "ns/iter",
            "extra": "iterations: 437\ncpu: 1612621.2883295198 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28614920.076922618,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28613342.30769231 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1024310845.0000023,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1024175825.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51982.13149847041,
            "unit": "ns/iter",
            "extra": "iterations: 13407\ncpu: 51967.864026254894 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51989.2863853271,
            "unit": "ns/iter",
            "extra": "iterations: 13412\ncpu: 51983.853936773005 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7588.166051780598,
            "unit": "ns/iter",
            "extra": "iterations: 92158\ncpu: 7586.766791814059 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1342701.328185328,
            "unit": "ns/iter",
            "extra": "iterations: 518\ncpu: 1342538.8841698843 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 965738838.9999965,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 965043295.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1521684.013043481,
            "unit": "ns/iter",
            "extra": "iterations: 460\ncpu: 1521568.3934782583 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1999180.8820058915,
            "unit": "ns/iter",
            "extra": "iterations: 339\ncpu: 1999092.2212389351 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2568496.402930439,
            "unit": "ns/iter",
            "extra": "iterations: 273\ncpu: 2568301.908424911 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68346761.09999976,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68339908.29999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51298710814.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51289021980 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11865826303.000006,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11864208075.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33384544.904760916,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33379911.761904795 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99615086921.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99605617952.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1873376416.0000136,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1873200590.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 215474937.66667005,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 215422799.3333393 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148953175769.99997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148939835556 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16315322.767441949,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16313711.604651459 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22092773.28124948,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22091696.71874989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65340920.36363601,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65334580.818180464 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 118390280.66665946,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 118356661.33333689 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 110434.17827738643,
            "unit": "ns/iter",
            "extra": "iterations: 6316\ncpu: 110408.3161811268 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 428056.29877218,
            "unit": "ns/iter",
            "extra": "iterations: 1466\ncpu: 428045.1466575685 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3619088.155440276,
            "unit": "ns/iter",
            "extra": "iterations: 193\ncpu: 3618763.968911905 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6383673.163636352,
            "unit": "ns/iter",
            "extra": "iterations: 110\ncpu: 6382949.609091136 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 151583040.5999964,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151566629.59999496 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16323264214.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16322015514.999975 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14755.789238710855,
            "unit": "ns/iter",
            "extra": "iterations: 47262\ncpu: 14755.65769539987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19750.599678093808,
            "unit": "ns/iter",
            "extra": "iterations: 35414\ncpu: 19747.99017337803 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48313.24206458794,
            "unit": "ns/iter",
            "extra": "iterations: 14492\ncpu: 48311.59308584067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 257498.45595282887,
            "unit": "ns/iter",
            "extra": "iterations: 2713\ncpu: 257473.8562477141 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1526774.5098468862,
            "unit": "ns/iter",
            "extra": "iterations: 457\ncpu: 1526761.2122538374 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7016647.170000282,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7015818.330000344 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30086477.521738585,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30084199.652173497 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150298481.40000013,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150284739.4000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 823291514.0000045,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 823226024.0000073 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5004187763.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5003820204.000022 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 39637787929.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 39631384378.00001 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "99e59a3deda0f290a6357b5d5116a1a61160cb51",
          "message": "Rename santizer build types",
          "timestamp": "2025-10-04T01:27:40+02:00",
          "tree_id": "2225456dd709192398b594f16f0afd92bfb291b5",
          "url": "https://github.com/marcluque/YASER/commit/99e59a3deda0f290a6357b5d5116a1a61160cb51"
        },
        "date": 1759534521720,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 184.67041775804907,
            "unit": "ns/iter",
            "extra": "iterations: 3670043\ncpu: 184.60700024495628 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 566.9565098375759,
            "unit": "ns/iter",
            "extra": "iterations: 1242074\ncpu: 566.9096068350195 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112376.2209321342,
            "unit": "ns/iter",
            "extra": "iterations: 6115\ncpu: 112359.38299264103 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1663897.7529691185,
            "unit": "ns/iter",
            "extra": "iterations: 421\ncpu: 1663690.225653206 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28670016.680000003,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28665973.6 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1012764386.9999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1012670013.9999993 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52909.01604318162,
            "unit": "ns/iter",
            "extra": "iterations: 13339\ncpu: 52886.46945048358 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52509.34026522006,
            "unit": "ns/iter",
            "extra": "iterations: 13272\ncpu: 52491.16433092225 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7748.6550601368845,
            "unit": "ns/iter",
            "extra": "iterations: 90294\ncpu: 7746.464316565887 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1361708.420542647,
            "unit": "ns/iter",
            "extra": "iterations: 516\ncpu: 1361610.8779069765 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 1059233414.9999943,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1059128947.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1545533.4988913687,
            "unit": "ns/iter",
            "extra": "iterations: 451\ncpu: 1545436.4966740552 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2030944.4244185942,
            "unit": "ns/iter",
            "extra": "iterations: 344\ncpu: 2030913.168604647 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2620879.7556390804,
            "unit": "ns/iter",
            "extra": "iterations: 266\ncpu: 2620695.5714285737 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 69326344.30000064,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 69319042.69999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 50705130878.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 50696875260 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 12200028796.000011,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12197406238 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 36168613.89473731,
            "unit": "ns/iter",
            "extra": "iterations: 19\ncpu: 36166820.00000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 103574394095,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 103566788329 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1923285499.9999917,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1923134845.999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 239136777.6666584,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 239118250.66666853 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 152481356488.99997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 152468589851.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16425935.883721069,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16424599.44186115 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22386997.612903588,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22385503.35483898 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 66934744.00000241,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 66926835.499998555 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 131402564.0000068,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 131373794.79999253 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 111896.12211583904,
            "unit": "ns/iter",
            "extra": "iterations: 6371\ncpu: 111864.90362579655 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 434006.9789733835,
            "unit": "ns/iter",
            "extra": "iterations: 1617\ncpu: 434004.12492269324 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3637172.7736841897,
            "unit": "ns/iter",
            "extra": "iterations: 190\ncpu: 3636770.1105264486 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6532406.742857282,
            "unit": "ns/iter",
            "extra": "iterations: 105\ncpu: 6531935.485714343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 156410359.5000006,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 156396475.99999762 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16626416246.999952,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16625320720.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 15108.706618352611,
            "unit": "ns/iter",
            "extra": "iterations: 46915\ncpu: 15108.214558243702 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 20073.580903372193,
            "unit": "ns/iter",
            "extra": "iterations: 34980\ncpu: 20071.91729559873 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 49015.44477110296,
            "unit": "ns/iter",
            "extra": "iterations: 14286\ncpu: 49014.17667646637 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 266012.42436974274,
            "unit": "ns/iter",
            "extra": "iterations: 2618\ncpu: 265991.46562261315 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1558870.8772322133,
            "unit": "ns/iter",
            "extra": "iterations: 448\ncpu: 1558808.6316963767 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7155182.81632698,
            "unit": "ns/iter",
            "extra": "iterations: 98\ncpu: 7154453.2142852135 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30552228.30434816,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30550738.86956635 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 155152141.40000352,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 155139896.5999965 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 837200896.000013,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 837167703.9999667 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5017015872.999991,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5016730058.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 38859076063.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38856615123.99997 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "3f33c993c5a8aef4893d0848a5bf9c65621a489e",
          "message": "Use proper flags for sanitizers",
          "timestamp": "2025-10-04T01:40:31+02:00",
          "tree_id": "66fa7590644d98809a4b68785cb46903914e2f1b",
          "url": "https://github.com/marcluque/YASER/commit/3f33c993c5a8aef4893d0848a5bf9c65621a489e"
        },
        "date": 1759535283810,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 179.98580735928905,
            "unit": "ns/iter",
            "extra": "iterations: 3937745\ncpu: 179.97702365186166 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 555.345625430172,
            "unit": "ns/iter",
            "extra": "iterations: 1262627\ncpu: 555.2866594805909 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111834.37877312266,
            "unit": "ns/iter",
            "extra": "iterations: 6162\ncpu: 111817.56069457973 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1739749.976303286,
            "unit": "ns/iter",
            "extra": "iterations: 422\ncpu: 1739611.4289099523 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28114763.807691973,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28110560.53846152 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 976203411.0000286,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 976102851.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51693.51121842766,
            "unit": "ns/iter",
            "extra": "iterations: 13460\ncpu: 51676.13915304606 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51769.46777546806,
            "unit": "ns/iter",
            "extra": "iterations: 13468\ncpu: 51761.85773685776 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7643.349674558583,
            "unit": "ns/iter",
            "extra": "iterations: 91568\ncpu: 7642.056373405563 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1350262.2085769211,
            "unit": "ns/iter",
            "extra": "iterations: 513\ncpu: 1350040.504873295 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 938892660.0000218,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 938821402.9999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1535886.098253307,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1535661.1681222697 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2012950.9971264598,
            "unit": "ns/iter",
            "extra": "iterations: 348\ncpu: 2012776.4856321828 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2587652.464684133,
            "unit": "ns/iter",
            "extra": "iterations: 269\ncpu: 2587236.8475836455 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68543650.10000265,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68542211.99999984 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 52926730819,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 52919494905 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11885350006.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11883856234.000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 34258606.71428555,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 34254289.85714315 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99457881915.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99449351364 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1848076213.000013,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1847928289.9999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 207651949.66666436,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 207641655.33333313 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148639596357.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148628352714.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16386304.186047984,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16383205.162790725 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22170897.031251967,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22168898.37499991 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65072807.8181828,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65041846.54545497 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 118111252.1666705,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 118099567.83333556 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109110.9391849483,
            "unit": "ns/iter",
            "extra": "iterations: 6380\ncpu: 109093.39373041008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 429945.19570553396,
            "unit": "ns/iter",
            "extra": "iterations: 1630\ncpu: 429904.02515338914 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3692799.7864578306,
            "unit": "ns/iter",
            "extra": "iterations: 192\ncpu: 3692152.442708263 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6467591.28037438,
            "unit": "ns/iter",
            "extra": "iterations: 107\ncpu: 6467414.009345753 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 151402543.80000895,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151392232.0000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16352029801.000072,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16349842671.000032 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14743.943875608466,
            "unit": "ns/iter",
            "extra": "iterations: 47270\ncpu: 14741.818849163623 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19577.744660031298,
            "unit": "ns/iter",
            "extra": "iterations: 35768\ncpu: 19575.957084543727 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48550.875665583946,
            "unit": "ns/iter",
            "extra": "iterations: 14461\ncpu: 48545.544498997595 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 262321.5126676421,
            "unit": "ns/iter",
            "extra": "iterations: 2684\ncpu: 262262.2198211757 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1538007.5912087325,
            "unit": "ns/iter",
            "extra": "iterations: 455\ncpu: 1537885.2593406527 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7044522.6363637,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7043837.616161666 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30237295.56521768,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30235870.47826111 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 151110104.80000004,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151095060.199998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 823170266.0000337,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 823042455.0000066 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4999424637.000061,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4998931008.999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 40972760923.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 40967696737.99997 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "c3472306788c0b8b47e8c483085c0e72fc688892",
          "message": "Disable MSAN for macos",
          "timestamp": "2025-10-04T01:51:48+02:00",
          "tree_id": "4cf91776df76f1232686b2fff0ccdcb9117e5764",
          "url": "https://github.com/marcluque/YASER/commit/c3472306788c0b8b47e8c483085c0e72fc688892"
        },
        "date": 1759535958761,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 176.91385905966058,
            "unit": "ns/iter",
            "extra": "iterations: 3957433\ncpu: 176.90457248423414 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 558.2482741204045,
            "unit": "ns/iter",
            "extra": "iterations: 1259213\ncpu: 558.1712942925462 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 110095.05264927258,
            "unit": "ns/iter",
            "extra": "iterations: 5945\ncpu: 110073.90630782172 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1638103.8688525727,
            "unit": "ns/iter",
            "extra": "iterations: 427\ncpu: 1638048.402810304 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28688782.67999662,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28685085.76 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 886344530.9999634,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 886233400.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52346.90811717233,
            "unit": "ns/iter",
            "extra": "iterations: 13724\ncpu: 52340.522733896796 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51757.20517766163,
            "unit": "ns/iter",
            "extra": "iterations: 13481\ncpu: 51745.09353905504 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7574.5067749798745,
            "unit": "ns/iter",
            "extra": "iterations: 92325\ncpu: 7573.071616571889 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1351320.079303683,
            "unit": "ns/iter",
            "extra": "iterations: 517\ncpu: 1351155.6286266914 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 965600001.9999738,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 965374240.9999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1529869.470459495,
            "unit": "ns/iter",
            "extra": "iterations: 457\ncpu: 1529689.146608313 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2009799.9568967768,
            "unit": "ns/iter",
            "extra": "iterations: 348\ncpu: 2009591.8735632193 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2582321.0442801756,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2582080.4907749128 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68578282.4999933,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68574853.19999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 50758807883.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 50749720619 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11881789501.999947,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11880891582.999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33269121.285716858,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33258242.00000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99637456682.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99628914377.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1854637403.9999592,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1854501604.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 213734050.66666842,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 213697942.6666604 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 149273340289.0001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 149263215941 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 15978020.22727344,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 15976536.068181572 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21835355.3437467,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21833703.531250138 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65938028.909076,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65932572.18181944 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 122890065.66667618,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 122887265.83332731 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109857.85189851644,
            "unit": "ns/iter",
            "extra": "iterations: 6347\ncpu: 109826.26091066962 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 432682.1361127627,
            "unit": "ns/iter",
            "extra": "iterations: 1631\ncpu: 431492.1140404648 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3617090.20103028,
            "unit": "ns/iter",
            "extra": "iterations: 194\ncpu: 3616745.7474226872 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6384962.648149263,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6384609.07407429 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 150735783.00002736,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150710620.7999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16278499034.000107,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16277581687.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14654.511748358667,
            "unit": "ns/iter",
            "extra": "iterations: 47496\ncpu: 14653.561141991702 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19693.65206397779,
            "unit": "ns/iter",
            "extra": "iterations: 35199\ncpu: 19691.59584079179 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48466.613784047826,
            "unit": "ns/iter",
            "extra": "iterations: 14466\ncpu: 48465.650490806656 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 259634.12569522447,
            "unit": "ns/iter",
            "extra": "iterations: 2697\ncpu: 259605.4764553092 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1542143.712087916,
            "unit": "ns/iter",
            "extra": "iterations: 455\ncpu: 1542077.9318681746 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7062606.9191922685,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7062089.151515185 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30216400.65216873,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30214329.956520386 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 149998980.20000726,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 149980404.60000083 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 832108379.0001466,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 832072920.00003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5184526437.000158,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5184248840.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 39789577248.99988,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 39786261734.999985 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "4e3d7485c8085066c545dc7cf47b92559b6cfe55",
          "message": "Attempt -O3 for sanitizers",
          "timestamp": "2025-10-04T01:56:53+02:00",
          "tree_id": "4b8b60d71304c1e1bdfbdba0eb5042cd6235a1b5",
          "url": "https://github.com/marcluque/YASER/commit/4e3d7485c8085066c545dc7cf47b92559b6cfe55"
        },
        "date": 1759536332052,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 183.22119223297048,
            "unit": "ns/iter",
            "extra": "iterations: 3937150\ncpu: 183.20432724178656 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 554.5063169652087,
            "unit": "ns/iter",
            "extra": "iterations: 1259703\ncpu: 554.4558360184901 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111133.22130080545,
            "unit": "ns/iter",
            "extra": "iterations: 6150\ncpu: 111116.4525203252 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1775826.192399018,
            "unit": "ns/iter",
            "extra": "iterations: 421\ncpu: 1775709.6175771968 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 29080983.600001674,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 29077183.640000008 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1031557502.9999309,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1031486701.9999996 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52480.705452126065,
            "unit": "ns/iter",
            "extra": "iterations: 13536\ncpu: 52465.4979314421 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52134.417906002025,
            "unit": "ns/iter",
            "extra": "iterations: 13448\ncpu: 52114.30346519932 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7527.699039326411,
            "unit": "ns/iter",
            "extra": "iterations: 92331\ncpu: 7527.213666049322 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1339688.4759152539,
            "unit": "ns/iter",
            "extra": "iterations: 519\ncpu: 1339565.6146435468 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 959539032.000066,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 959326439.0000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1536795.076419305,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1536284.469432317 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2010687.9971262056,
            "unit": "ns/iter",
            "extra": "iterations: 348\ncpu: 2010456.3936781636 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2572187.490775033,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2571857.7232472296 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68579564.10000269,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68575904.99999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51583146263.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51579141304 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11950716619.999866,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11949679486.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 34097757.14284738,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 34082873.142856956 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99819443843.00005,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99810197999.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1863463733.999879,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1863272115.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 209300754.33329877,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 209295101.33333907 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148960851851.00015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148950963848.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16272440.279064626,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16271268.372093366 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22287170.516128458,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22284422.483870283 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65260667.27273743,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65257403.63636342 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 120213222.66665871,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 120187358.6666693 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109979.52291273444,
            "unit": "ns/iter",
            "extra": "iterations: 6372\ncpu: 109951.78483992293 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 427328.13369972334,
            "unit": "ns/iter",
            "extra": "iterations: 1638\ncpu: 427286.4938949914 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3639960.5364583936,
            "unit": "ns/iter",
            "extra": "iterations: 192\ncpu: 3639987.5312499814 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6424347.9174311105,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6423634.100917544 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 151870088.19998482,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151859931.3999971 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16448404207.999828,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16447405029.000038 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14743.007183030826,
            "unit": "ns/iter",
            "extra": "iterations: 47473\ncpu: 14741.836412276143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19756.291220554125,
            "unit": "ns/iter",
            "extra": "iterations: 35492\ncpu: 19756.107545362636 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48381.90389285567,
            "unit": "ns/iter",
            "extra": "iterations: 14411\ncpu: 48377.93005343221 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 263418.92569083784,
            "unit": "ns/iter",
            "extra": "iterations: 2678\ncpu: 263414.58588499576 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1538851.8373628769,
            "unit": "ns/iter",
            "extra": "iterations: 455\ncpu: 1538719.73406587 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7067043.727271414,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7066939.5353539735 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30144303.52174674,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30141604.56521732 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 152212782.39996535,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 152203948.99999973 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 835423819.99996,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 835388985.9999981 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5204733134.9999695,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5204468969.999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 41496272390.00006,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 41492847649 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "1b5ed33fa031dbc25dc10c50bf9a556434f0adf7",
          "message": "Use 4 cores for parallel test execution",
          "timestamp": "2025-10-04T02:47:34+02:00",
          "tree_id": "a0771b791eeef00a3fb48eaed758b1e52d1f5a46",
          "url": "https://github.com/marcluque/YASER/commit/1b5ed33fa031dbc25dc10c50bf9a556434f0adf7"
        },
        "date": 1759539304482,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 185.1024110792272,
            "unit": "ns/iter",
            "extra": "iterations: 3679680\ncpu: 185.07574082528916 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 553.5658227015607,
            "unit": "ns/iter",
            "extra": "iterations: 1262019\ncpu: 553.5147656255572 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111569.63766933174,
            "unit": "ns/iter",
            "extra": "iterations: 6127\ncpu: 111564.68157336376 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1644810.9765807947,
            "unit": "ns/iter",
            "extra": "iterations: 427\ncpu: 1644661.6252927405 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28324950.076923236,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28322873.84615384 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 856154668.9999915,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 856018656.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52195.26859012446,
            "unit": "ns/iter",
            "extra": "iterations: 13448\ncpu: 52189.15295954785 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52409.49798537507,
            "unit": "ns/iter",
            "extra": "iterations: 13402\ncpu: 52404.505223101085 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7601.02416237468,
            "unit": "ns/iter",
            "extra": "iterations: 91837\ncpu: 7599.999074447118 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1363615.516765303,
            "unit": "ns/iter",
            "extra": "iterations: 507\ncpu: 1363517.0986193297 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 964359594.0000012,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 964151784.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1525339.1173913183,
            "unit": "ns/iter",
            "extra": "iterations: 460\ncpu: 1524868.6826086957 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2002264.7285714715,
            "unit": "ns/iter",
            "extra": "iterations: 350\ncpu: 2001827.234285715 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2577569.327205901,
            "unit": "ns/iter",
            "extra": "iterations: 272\ncpu: 2577357.3970588227 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68470353.00000073,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68466215.40000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51911638573.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51906066725 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11836840104.999992,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11833492912.000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33270929.09523799,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33260280.52380942 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99432637559.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99422482402.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1869937569.9999905,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1869565099.9999883 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 213273690.66665366,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 213210893.00000533 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148462878691,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148452507319 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16065268.340909712,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 16063916.113637334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21908685.875001054,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21905748.249999136 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 64629916.18181749,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64626536.45454772 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 118975823.83333354,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 118937389.4999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 110601.16532448988,
            "unit": "ns/iter",
            "extra": "iterations: 6333\ncpu: 110590.72966997717 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 427240.8746177481,
            "unit": "ns/iter",
            "extra": "iterations: 1635\ncpu: 427178.1785932847 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3615476.4300515805,
            "unit": "ns/iter",
            "extra": "iterations: 193\ncpu: 3615012.8704663343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6410787.814814441,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6409650.935184859 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 151336537.60000244,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151321877.80000097 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16296474514.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16293586857.000036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14921.01192218688,
            "unit": "ns/iter",
            "extra": "iterations: 47139\ncpu: 14919.488852117807 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19779.621552676297,
            "unit": "ns/iter",
            "extra": "iterations: 35281\ncpu: 19776.891499674253 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48105.40786038391,
            "unit": "ns/iter",
            "extra": "iterations: 14554\ncpu: 48099.429229077 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 259833.8625046429,
            "unit": "ns/iter",
            "extra": "iterations: 2691\ncpu: 259824.30100334063 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1530471.4288840166,
            "unit": "ns/iter",
            "extra": "iterations: 457\ncpu: 1530337.8183807184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7014722.199999711,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7014050.409999868 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30078950.26086979,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30076480.8695644 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150643656.3999955,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150635900.6000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 835048729.9999827,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 835020708.9999913 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5203763811.999977,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5203384726.000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 40807592672.999985,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 40804538433.00001 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "2061512194de528c7ea9c6db0736b4d70ae4f805",
          "message": "Run subset of tests for debug mode",
          "timestamp": "2025-10-04T03:50:33+02:00",
          "tree_id": "58866b990801bd610e48eea28c0685982e5ae095",
          "url": "https://github.com/marcluque/YASER/commit/2061512194de528c7ea9c6db0736b4d70ae4f805"
        },
        "date": 1759543089954,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 180.24782002451306,
            "unit": "ns/iter",
            "extra": "iterations: 3932269\ncpu: 180.24014659220927 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 559.1327078077442,
            "unit": "ns/iter",
            "extra": "iterations: 1261659\ncpu: 559.1007419595945 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 113176.91546053099,
            "unit": "ns/iter",
            "extra": "iterations: 6080\ncpu: 113173.77154605267 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1772111.2405660436,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1772094.759433962 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28657001.07692139,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28655698.73076924 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 891910665.0000117,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 891831784.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52818.073015638074,
            "unit": "ns/iter",
            "extra": "iterations: 13367\ncpu: 52807.28293558759 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52845.53680231103,
            "unit": "ns/iter",
            "extra": "iterations: 13491\ncpu: 52834.77792602473 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7802.892223301484,
            "unit": "ns/iter",
            "extra": "iterations: 90604\ncpu: 7801.879696260655 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1376946.9516128376,
            "unit": "ns/iter",
            "extra": "iterations: 496\ncpu: 1376926.9758064523 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 953068138.9999813,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 952816015.0000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1555825.5879733185,
            "unit": "ns/iter",
            "extra": "iterations: 449\ncpu: 1555726.9999999977 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2035015.1253644666,
            "unit": "ns/iter",
            "extra": "iterations: 343\ncpu: 2034691.8046647192 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2571969.7343174377,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2571645.0036900397 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68271126.00000192,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68268962.29999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 49914789126.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 49908592907 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11794340230.999979,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11791640819.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 32823263.1428564,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 32820049.33333364 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99243706968.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99238622850.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1849451389.0000234,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1849326737.0000126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 211147646.6666697,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 211069001.00000796 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148256627905.99994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148249131867 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 15993614.67441837,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 15992804.023255758 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21798224.468749795,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21797249.000000462 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 64329371.27273032,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64325161.54545324 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 118008439.99998277,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 117999164.16667126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109930.41346608255,
            "unit": "ns/iter",
            "extra": "iterations: 6327\ncpu: 109908.46846846702 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 426718.4151403692,
            "unit": "ns/iter",
            "extra": "iterations: 1638\ncpu: 426710.1056166378 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3609050.927835109,
            "unit": "ns/iter",
            "extra": "iterations: 194\ncpu: 3608716.9432988437 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6383853.427272161,
            "unit": "ns/iter",
            "extra": "iterations: 110\ncpu: 6383648.336363153 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 150671265.00000542,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150659808.3999961 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16183148936.99994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16182487300.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14772.925817205816,
            "unit": "ns/iter",
            "extra": "iterations: 47693\ncpu: 14772.66925963905 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19627.81494781803,
            "unit": "ns/iter",
            "extra": "iterations: 35644\ncpu: 19626.35501066231 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48077.29248064122,
            "unit": "ns/iter",
            "extra": "iterations: 14589\ncpu: 48075.44458153359 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 259592.80252884387,
            "unit": "ns/iter",
            "extra": "iterations: 2689\ncpu: 259578.38564523097 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1533890.8820961094,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1533869.1157205233 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7028284.839999515,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7027987.7299998365 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30103671.086956874,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30102456.913042534 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 149550978.3999978,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 149542802.40000343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 831867837.9999938,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 831839073.000026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5165497555.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5165148548.000048 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 40165218550.999954,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 40160790868.999985 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "5319b0ec15e47a93159b2f3c440946bfe874d5f5",
          "message": "Add certificate verification",
          "timestamp": "2025-10-04T04:09:30+02:00",
          "tree_id": "444937cb43fc3292a7ced0816c44171b4f907cb6",
          "url": "https://github.com/marcluque/YASER/commit/5319b0ec15e47a93159b2f3c440946bfe874d5f5"
        },
        "date": 1759544234175,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 184.08772479571513,
            "unit": "ns/iter",
            "extra": "iterations: 3842266\ncpu: 184.08068754219516 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 555.7731627375221,
            "unit": "ns/iter",
            "extra": "iterations: 1251223\ncpu: 555.7128049915963 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111100.35731647706,
            "unit": "ns/iter",
            "extra": "iterations: 6171\ncpu: 111088.0751904067 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1649525.997647074,
            "unit": "ns/iter",
            "extra": "iterations: 425\ncpu: 1649214.3199999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 29469780.11999818,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 29465260.959999993 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1103896874.0001564,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1103769992.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52120.032389262415,
            "unit": "ns/iter",
            "extra": "iterations: 13523\ncpu: 52111.3968054426 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51794.14481685522,
            "unit": "ns/iter",
            "extra": "iterations: 13486\ncpu: 51785.25915764497 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7659.593950806474,
            "unit": "ns/iter",
            "extra": "iterations: 91351\ncpu: 7657.889404604218 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1337421.4723323346,
            "unit": "ns/iter",
            "extra": "iterations: 506\ncpu: 1337268.9664031635 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 968082139.9999787,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 967926727 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1535564.953642369,
            "unit": "ns/iter",
            "extra": "iterations: 453\ncpu: 1535377.4083885208 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2022550.0029236658,
            "unit": "ns/iter",
            "extra": "iterations: 342\ncpu: 2022284.991228073 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2592778.4555556676,
            "unit": "ns/iter",
            "extra": "iterations: 270\ncpu: 2592501.759259261 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68816485.59999576,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68808882.70000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51587294234.99995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51580227598.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11936139412.000103,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11932831007.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33674106.38096165,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33665458.3809526 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 100012496138.99995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 100002284560.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1910264389.0000763,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1910040241.0000186 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 219020243.99999693,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 218965296.66666234 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 149564261640.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 149547948224.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16566179.571430525,
            "unit": "ns/iter",
            "extra": "iterations: 42\ncpu: 16564387.238095907 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22384132.967743192,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22380451.548386764 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65843676.90908783,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65834842.2727241 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 121448554.00000173,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 121419852.1666674 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109520.82862493065,
            "unit": "ns/iter",
            "extra": "iterations: 6407\ncpu: 109504.44763539612 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 431681.1541795951,
            "unit": "ns/iter",
            "extra": "iterations: 1615\ncpu: 431659.0018575759 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3647606.2968754754,
            "unit": "ns/iter",
            "extra": "iterations: 192\ncpu: 3647455.2447917457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6461605.601851227,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6461132.444444375 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 152210719.40000004,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 152191578.80000013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16562796119.00004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16561486370.000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14778.67306307699,
            "unit": "ns/iter",
            "extra": "iterations: 47214\ncpu: 14777.7183038936 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19715.826705585714,
            "unit": "ns/iter",
            "extra": "iterations: 35633\ncpu: 19714.959391575372 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48117.77199146936,
            "unit": "ns/iter",
            "extra": "iterations: 14517\ncpu: 48113.143142524335 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 262898.5548871844,
            "unit": "ns/iter",
            "extra": "iterations: 2660\ncpu: 262887.58796994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1549077.5951328806,
            "unit": "ns/iter",
            "extra": "iterations: 452\ncpu: 1548972.9402654534 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7075018.484850473,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7074399.151514916 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30304811.8695662,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30302071.173912775 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 151203202.40002912,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151189764.3999987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 842748777.9999865,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 842665790.0000123 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5274112010.999943,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5273690665.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 42479266724.999886,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 42472626553.999985 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "6acb3fda48782a775ba2953d06b3195fc3e319da",
          "message": "Add certificate verification for all tests",
          "timestamp": "2025-10-04T04:32:57+02:00",
          "tree_id": "d0cf83467dd400bc5235ae19826e9a59825447fb",
          "url": "https://github.com/marcluque/YASER/commit/6acb3fda48782a775ba2953d06b3195fc3e319da"
        },
        "date": 1759545638721,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 177.04651015945515,
            "unit": "ns/iter",
            "extra": "iterations: 3911726\ncpu: 177.03074141696018 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 556.8632279172617,
            "unit": "ns/iter",
            "extra": "iterations: 1261098\ncpu: 556.8170348378953 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112622.16078752997,
            "unit": "ns/iter",
            "extra": "iterations: 6095\ncpu: 112594.53322395407 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1656196.4498777601,
            "unit": "ns/iter",
            "extra": "iterations: 409\ncpu: 1655982.897310514 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28084154.307692282,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28081397.038461547 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1105160917.0000062,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1105083823.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51942.56923191125,
            "unit": "ns/iter",
            "extra": "iterations: 13462\ncpu: 51937.73896894966 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51651.60555720999,
            "unit": "ns/iter",
            "extra": "iterations: 13424\ncpu: 51643.76199344461 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7613.015291051272,
            "unit": "ns/iter",
            "extra": "iterations: 92080\ncpu: 7610.633633796695 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1357860.9440154491,
            "unit": "ns/iter",
            "extra": "iterations: 518\ncpu: 1357740.7644787638 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 980725186.0000008,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 980553570.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1533780.7472766736,
            "unit": "ns/iter",
            "extra": "iterations: 459\ncpu: 1530308.749455338 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2009498.6446991598,
            "unit": "ns/iter",
            "extra": "iterations: 349\ncpu: 2009232.3266475624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2589671.2066420596,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2589348.5830258275 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68500015.70000046,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68493505.30000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51402851780.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51392192006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11915917390.000004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11914442664.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 34174945.15000072,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 34170072.50000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99522332716,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99515317085.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1851197112.9999835,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1851092713.000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 214388936.00000596,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 214288829.66666642 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148833238446,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148820153563.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16272774.279069953,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16271399.813953139 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22059647.687498797,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22056022.124999687 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65555772.727272846,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65553001.2727261 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 120958641.83334015,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 120941130.33332594 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 110318.20708103731,
            "unit": "ns/iter",
            "extra": "iterations: 6355\ncpu: 110280.83068450425 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 427565.7933579245,
            "unit": "ns/iter",
            "extra": "iterations: 1626\ncpu: 427516.95940960845 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3638275.2604167126,
            "unit": "ns/iter",
            "extra": "iterations: 192\ncpu: 3638051.3645832837 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6401909.201834861,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6401191.431192428 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 151555883.59999683,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151543272.20000142 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16252869747.000034,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16251365394.999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14707.241821884958,
            "unit": "ns/iter",
            "extra": "iterations: 47138\ncpu: 14705.560481989274 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19774.920424328153,
            "unit": "ns/iter",
            "extra": "iterations: 35350\ncpu: 19773.770014144065 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48140.77055830372,
            "unit": "ns/iter",
            "extra": "iterations: 14544\ncpu: 48134.32508250755 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 260708.99480135628,
            "unit": "ns/iter",
            "extra": "iterations: 2693\ncpu: 260695.53026364424 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1537178.6529680246,
            "unit": "ns/iter",
            "extra": "iterations: 438\ncpu: 1537074.863013632 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7029297.3737374,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7029086.474747169 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30150060.60869659,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30147518.347825512 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150779626.19999427,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150769914.80000287 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 834902432.9999679,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 834843651.9999609 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5198988409.000037,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5198662619.999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 41131418055.99997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 41126629824.999954 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "c554c63a2580fbab745d80e4d72fab8feebcb649",
          "message": "Remove hardcoded version number for release workflow",
          "timestamp": "2025-10-04T04:35:33+02:00",
          "tree_id": "c70ca8d9906f5796f7c0c69bfe1949b132466ce8",
          "url": "https://github.com/marcluque/YASER/commit/c554c63a2580fbab745d80e4d72fab8feebcb649"
        },
        "date": 1759545778648,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 181.21724005234216,
            "unit": "ns/iter",
            "extra": "iterations: 3957691\ncpu: 181.20785326595734 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 556.6871035957552,
            "unit": "ns/iter",
            "extra": "iterations: 1262127\ncpu: 556.6001812812816 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111550.14783031044,
            "unit": "ns/iter",
            "extra": "iterations: 6176\ncpu: 111543.41580310882 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1752444.6721311514,
            "unit": "ns/iter",
            "extra": "iterations: 427\ncpu: 1752342.0163934436 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28196835.269230727,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28195045.730769243 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 851681020.9999974,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 851586584.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52092.02311542992,
            "unit": "ns/iter",
            "extra": "iterations: 13584\ncpu: 52086.45605123676 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52069.81462140961,
            "unit": "ns/iter",
            "extra": "iterations: 13405\ncpu: 52056.81357702349 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7662.998919320145,
            "unit": "ns/iter",
            "extra": "iterations: 91609\ncpu: 7662.6536148195055 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1359402.5405405364,
            "unit": "ns/iter",
            "extra": "iterations: 518\ncpu: 1359328.308880308 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 947305522.9999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 946556516.0000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1522230.7139737888,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1521895.2292576397 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2000262.0971428494,
            "unit": "ns/iter",
            "extra": "iterations: 350\ncpu: 1999809.7628571442 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2574885.4705882226,
            "unit": "ns/iter",
            "extra": "iterations: 272\ncpu: 2574357.724264711 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68520446.40000089,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68515672.60000007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51729081226.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51724450299 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11920889719.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11919150658.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33189633.999999806,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33188092.80952383 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 100033675722.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 100025023233.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1831648074.9999754,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1831495125.999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 206673298.66666743,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 206665964.66666457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 149537859002.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 149529589545.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16002570.272727273,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 16001149.340908682 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21727358.78124854,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21727305.06249998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 64723912.45454839,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64720995.36363306 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 117092948.00000219,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 117087921.16667156 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109934.96628859175,
            "unit": "ns/iter",
            "extra": "iterations: 6348\ncpu: 109903.33585381682 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 426077.47490818775,
            "unit": "ns/iter",
            "extra": "iterations: 1634\ncpu: 426062.6395349021 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3593638.804123732,
            "unit": "ns/iter",
            "extra": "iterations: 194\ncpu: 3593483.221649616 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6372134.293577792,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6371604.119266033 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 150814004.5999994,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150804068.39999795 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16355549230.999998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16354602491.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14807.485985656625,
            "unit": "ns/iter",
            "extra": "iterations: 47273\ncpu: 14806.579294735173 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19779.845036183182,
            "unit": "ns/iter",
            "extra": "iterations: 35376\ncpu: 19778.721647444396 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48041.66397315976,
            "unit": "ns/iter",
            "extra": "iterations: 14603\ncpu: 48040.458672877314 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 261653.14291003844,
            "unit": "ns/iter",
            "extra": "iterations: 2701\ncpu: 261639.27952609461 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1528373.2407003061,
            "unit": "ns/iter",
            "extra": "iterations: 457\ncpu: 1528325.004376351 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7027324.969999995,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7026975.850000099 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30137254.04347813,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30134943.043477684 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 149598143.60000792,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 149594179.99999687 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 819714478.9999697,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 819650443.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4981595874.999982,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4981333661.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 38007071521,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38004354448.000015 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "6198fdb95b6788c7b32bb43bd987b785130b3794",
          "message": "Use correct path for certificate verification step",
          "timestamp": "2025-10-04T04:36:53+02:00",
          "tree_id": "c7b32effb80513d1a0d7194667d57a93014a6a9f",
          "url": "https://github.com/marcluque/YASER/commit/6198fdb95b6788c7b32bb43bd987b785130b3794"
        },
        "date": 1759545856056,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 177.46759311335524,
            "unit": "ns/iter",
            "extra": "iterations: 3938345\ncpu: 177.45992060116626 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 557.4690969103792,
            "unit": "ns/iter",
            "extra": "iterations: 1256088\ncpu: 557.4556352739617 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112461.52766863072,
            "unit": "ns/iter",
            "extra": "iterations: 6108\ncpu: 112456.53912901113 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1762497.8829040157,
            "unit": "ns/iter",
            "extra": "iterations: 427\ncpu: 1762462.2927400474 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28629808.119999323,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28627806.640000004 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 867502387.0000018,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 867453713.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52673.25775062433,
            "unit": "ns/iter",
            "extra": "iterations: 13257\ncpu: 52664.78343516629 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52267.39216152032,
            "unit": "ns/iter",
            "extra": "iterations: 12630\ncpu: 52264.67395091051 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7609.290865752017,
            "unit": "ns/iter",
            "extra": "iterations: 91458\ncpu: 7609.012497539853 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1339015.1503906988,
            "unit": "ns/iter",
            "extra": "iterations: 512\ncpu: 1338880.8027343743 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 920036181.0000004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 919926464.9999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1527284.5130434243,
            "unit": "ns/iter",
            "extra": "iterations: 460\ncpu: 1527008.8673913043 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2004850.707736324,
            "unit": "ns/iter",
            "extra": "iterations: 349\ncpu: 2004424.2263610328 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2579390.5350551927,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2579095.5682656867 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68517784.10000406,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68508360.50000009 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 50113517442.000046,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 50110575481.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11819967921,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11819214803.000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33060930.761902936,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33058394.619047925 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99303643014.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99296981902.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1832088790.9999897,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1831967422.0000196 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 207513895.66667438,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 207507374.0000069 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148077006519,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148069533751 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 15987698.47727381,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 15985339.250000471 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21777481.46874947,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21775949.499998502 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 64623895.090914056,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64615825.727271795 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 117240068.3333308,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 117228339.16666293 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 111142.94204276931,
            "unit": "ns/iter",
            "extra": "iterations: 6315\ncpu: 111118.88171021671 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 430809.58395060763,
            "unit": "ns/iter",
            "extra": "iterations: 1620\ncpu: 430771.54814816255 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3632531.1502595576,
            "unit": "ns/iter",
            "extra": "iterations: 193\ncpu: 3632183.41968926 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6419588.3611104265,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6419187.777778061 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 150523374.79999095,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150517211.2000082 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16180249044.999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16179228821.000038 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14658.081952157341,
            "unit": "ns/iter",
            "extra": "iterations: 47906\ncpu: 14657.10501816049 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19524.073759023926,
            "unit": "ns/iter",
            "extra": "iterations: 35738\ncpu: 19523.711875314886 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48005.66886145001,
            "unit": "ns/iter",
            "extra": "iterations: 14580\ncpu: 48002.724965703965 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 260092.52225521905,
            "unit": "ns/iter",
            "extra": "iterations: 2696\ncpu: 260088.25370920388 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1538073.2149123477,
            "unit": "ns/iter",
            "extra": "iterations: 456\ncpu: 1538018.6162281306 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7033674.689999998,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7033503.229999951 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30125306.782605074,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30122406.86956355 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150917278.60001355,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150907355.59999758 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 921103270.9999927,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 921035149.999966 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5065818349.999972,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5065521775.999969 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 38272486716,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38270266558 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "918f8ad0c126e32af179e461821990f7134ab288",
          "message": "Exclude pigeonhole N>=8 from debug tests",
          "timestamp": "2025-10-04T05:06:11+02:00",
          "tree_id": "e54cb263af0b5d1d43702df373617b285ba62fac",
          "url": "https://github.com/marcluque/YASER/commit/918f8ad0c126e32af179e461821990f7134ab288"
        },
        "date": 1759547638245,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 175.3675852795249,
            "unit": "ns/iter",
            "extra": "iterations: 3965254\ncpu: 175.33433797683583 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 569.3781843707511,
            "unit": "ns/iter",
            "extra": "iterations: 1266459\ncpu: 569.3211394920799 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111377.01832036201,
            "unit": "ns/iter",
            "extra": "iterations: 6168\ncpu: 111365.47714007784 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1767728.3791469268,
            "unit": "ns/iter",
            "extra": "iterations: 422\ncpu: 1767469.5710900477 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 31723730.71428562,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 31720537.61904762 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1298019207.9999995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1297814110 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52817.06558221839,
            "unit": "ns/iter",
            "extra": "iterations: 13586\ncpu: 52796.14625349619 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52001.716264788396,
            "unit": "ns/iter",
            "extra": "iterations: 13354\ncpu: 51993.492586490924 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7609.028933407193,
            "unit": "ns/iter",
            "extra": "iterations: 91797\ncpu: 7605.975489395077 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1360228.1656804914,
            "unit": "ns/iter",
            "extra": "iterations: 507\ncpu: 1359748.8224852046 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 945659742.9999931,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 945509114 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1525758.410377366,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1525303.2216981135 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2011061.7665706496,
            "unit": "ns/iter",
            "extra": "iterations: 347\ncpu: 2010519.4812680106 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2591341.3394834264,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2590884.2656826586 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68559475.60000004,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68548594.20000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 63341289700.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 63333742485.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 12138971807.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12137581449.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33980691.47619069,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33974794.57142828 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 100206850320.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 100197696910 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1895379957.0000455,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1895164412.000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 210324785.0000116,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 210298105.00000206 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 149524823489.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 149510499636.99997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16706076.642855179,
            "unit": "ns/iter",
            "extra": "iterations: 42\ncpu: 16703325.119047057 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22281711.8333334,
            "unit": "ns/iter",
            "extra": "iterations: 30\ncpu: 22280220.433333397 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65686478.090914205,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65675929.36363553 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 119716761.99999593,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 119678734.50000374 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 114840.9621000752,
            "unit": "ns/iter",
            "extra": "iterations: 6095\ncpu: 114806.5368334745 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 434738.9317194529,
            "unit": "ns/iter",
            "extra": "iterations: 1611\ncpu: 434675.46058349183 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3691040.6216219524,
            "unit": "ns/iter",
            "extra": "iterations: 185\ncpu: 3690699.3189186445 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6484495.22222239,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6483191.194444911 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 152355680.40000087,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 152332740.6000021 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16703063883.000027,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16701519001.000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14757.767286401386,
            "unit": "ns/iter",
            "extra": "iterations: 47870\ncpu: 14757.339398369817 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19875.07912918477,
            "unit": "ns/iter",
            "extra": "iterations: 35461\ncpu: 19874.089619581253 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48616.04024144793,
            "unit": "ns/iter",
            "extra": "iterations: 14413\ncpu: 48615.28030250686 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 265165.2683754471,
            "unit": "ns/iter",
            "extra": "iterations: 2653\ncpu: 265127.90388238203 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1548556.7505518333,
            "unit": "ns/iter",
            "extra": "iterations: 453\ncpu: 1548537.7924944067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7037544.464646952,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7037025.000000319 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30210593.608691614,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30208952.391304772 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150851324.99998507,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150837345.9999916 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 821362597.9999506,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 821256664.9999644 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5072240033.000071,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5071808982.00005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 42781958644.000046,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 42778869875 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "fcae28cfbad9a98ba0433028d2e717f195c8ddea",
          "message": "Fix number of processes for parallel certificate verification",
          "timestamp": "2025-10-04T05:16:57+02:00",
          "tree_id": "83fe7611d313e53f1dd738833f2993c99e5993b3",
          "url": "https://github.com/marcluque/YASER/commit/fcae28cfbad9a98ba0433028d2e717f195c8ddea"
        },
        "date": 1759548283723,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 186.67897772695346,
            "unit": "ns/iter",
            "extra": "iterations: 3733797\ncpu: 186.6660731689484 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 568.3874756278216,
            "unit": "ns/iter",
            "extra": "iterations: 1243735\ncpu: 568.3113235536508 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112283.24854432784,
            "unit": "ns/iter",
            "extra": "iterations: 6011\ncpu: 112267.39144901015 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1642973.1084905218,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1642725.839622641 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 29258343.360002074,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 29256545.759999976 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1076369154.999952,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1076266747 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52765.85450621426,
            "unit": "ns/iter",
            "extra": "iterations: 13437\ncpu: 52759.54915531736 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 53431.6652858319,
            "unit": "ns/iter",
            "extra": "iterations: 13277\ncpu: 53430.8843865331 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7662.599638529201,
            "unit": "ns/iter",
            "extra": "iterations: 91847\ncpu: 7661.277646520847 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1359772.060194241,
            "unit": "ns/iter",
            "extra": "iterations: 515\ncpu: 1359590.6330097076 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 968469560.0000168,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 968330211.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1531813.921397218,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1531462.0742358093 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2023605.2578796581,
            "unit": "ns/iter",
            "extra": "iterations: 349\ncpu: 2023078.4555873964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2583396.922509027,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2582988.0184501866 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68391463.90000224,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68385242.49999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 55506458115.0001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 55500751951.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 12055070445.999945,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12053803302.999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 34730509.19999991,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 34722363.45000042 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 100593200892.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 100582413730 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1890956310.0000923,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1890679400.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 215395103.33332145,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 215342153.66667315 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 150433780569.99994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 150419790073.00003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16344286.186045624,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16342157.441860585 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 22276911.387096684,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22274385.1935474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 65654797.45454054,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65642302.09091255 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 121089856.83331259,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 121085228.66666742 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109535.0641686092,
            "unit": "ns/iter",
            "extra": "iterations: 6405\ncpu: 109518.77408274324 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 428593.5441717767,
            "unit": "ns/iter",
            "extra": "iterations: 1630\ncpu: 428585.1226993782 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3673482.9526315145,
            "unit": "ns/iter",
            "extra": "iterations: 190\ncpu: 3673037.189473629 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6459906.112149414,
            "unit": "ns/iter",
            "extra": "iterations: 107\ncpu: 6459798.429906213 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 152166454.6000011,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 152150781.8000032 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16480344767.000134,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16479080350.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14729.03410239133,
            "unit": "ns/iter",
            "extra": "iterations: 47504\ncpu: 14728.523808521224 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19692.246097051993,
            "unit": "ns/iter",
            "extra": "iterations: 35486\ncpu: 19690.786422815436 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 47833.70949720057,
            "unit": "ns/iter",
            "extra": "iterations: 14678\ncpu: 47832.25398555688 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 257534.8978613303,
            "unit": "ns/iter",
            "extra": "iterations: 2712\ncpu: 257513.46755161078 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1529112.457516231,
            "unit": "ns/iter",
            "extra": "iterations: 459\ncpu: 1529014.0544662545 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7032140.94949434,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7031274.444444199 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30186591.826083276,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30186104.260869104 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150416998.99998093,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150406869.7999969 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 835345060.0000087,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 835282475.0000423 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 5241518077.999899,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5241150215.000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 43046548775.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 43042439717.00004 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "96314c5f99aabb1c69d7f261dfeff8550801d193",
          "message": "Run benchmark on every push to mainline",
          "timestamp": "2025-10-04T16:21:28+02:00",
          "tree_id": "240c0017a40acb6f69db09614cb0daa4fb5f06fc",
          "url": "https://github.com/marcluque/YASER/commit/96314c5f99aabb1c69d7f261dfeff8550801d193"
        },
        "date": 1759588139964,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 178.31161173720744,
            "unit": "ns/iter",
            "extra": "iterations: 3879764\ncpu: 178.29966461877578 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 554.2921426600146,
            "unit": "ns/iter",
            "extra": "iterations: 1264461\ncpu: 554.271518061846 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111405.3375651051,
            "unit": "ns/iter",
            "extra": "iterations: 6144\ncpu: 111401.275390625 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1755763.7172896985,
            "unit": "ns/iter",
            "extra": "iterations: 428\ncpu: 1755745.0957943923 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28457682.96153805,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28455945.42307692 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 868358768.9999968,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 868292411.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52235.3102456289,
            "unit": "ns/iter",
            "extra": "iterations: 13557\ncpu: 52225.20137198495 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52651.33556897042,
            "unit": "ns/iter",
            "extra": "iterations: 13419\ncpu: 52642.576645055495 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7816.823338464535,
            "unit": "ns/iter",
            "extra": "iterations: 89646\ncpu: 7815.884222385827 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1357734.3234126759,
            "unit": "ns/iter",
            "extra": "iterations: 504\ncpu: 1357578.61111111 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 942625755.999984,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 942458457.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1537044.2412280464,
            "unit": "ns/iter",
            "extra": "iterations: 456\ncpu: 1536569.4539473662 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2021332.3872832663,
            "unit": "ns/iter",
            "extra": "iterations: 346\ncpu: 2020802.505780347 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2592962.8475837302,
            "unit": "ns/iter",
            "extra": "iterations: 269\ncpu: 2592335.338289961 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 68503405.10000023,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68501105.30000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51354481079.00004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51345557263.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11791728361.999958,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11790508682.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 33057224.142859403,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33054087.619047683 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 99273713710.00005,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99265759162 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1854375312.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1854169408.0000184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 212637510.66665766,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 212630618.99999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148160727825.99997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148149029576.00003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 16022763.750000155,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 16021155.113636805 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21757730.499999184,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21756685.187499512 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 64355336.81818387,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64349931.99999636 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 117127043.00000118,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 117107184.16666548 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 109790.8874547394,
            "unit": "ns/iter",
            "extra": "iterations: 6353\ncpu: 109789.15126712107 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 432678.7591330812,
            "unit": "ns/iter",
            "extra": "iterations: 1615\ncpu: 432631.2786377629 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3613495.6269430225,
            "unit": "ns/iter",
            "extra": "iterations: 193\ncpu: 3613289.7409325596 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6398594.036697615,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6398205.660550211 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 150646826.9999914,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150639713.8000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16213595694.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16212641034 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14811.0495162939,
            "unit": "ns/iter",
            "extra": "iterations: 47136\ncpu: 14809.827499151224 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19771.682315759263,
            "unit": "ns/iter",
            "extra": "iterations: 34805\ncpu: 19770.80226978974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48572.525579784786,
            "unit": "ns/iter",
            "extra": "iterations: 14445\ncpu: 48570.388023538886 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 261293.26990655423,
            "unit": "ns/iter",
            "extra": "iterations: 2675\ncpu: 261281.72411214007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1541435.1714285898,
            "unit": "ns/iter",
            "extra": "iterations: 455\ncpu: 1541299.940659273 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7071652.151515109,
            "unit": "ns/iter",
            "extra": "iterations: 99\ncpu: 7071607.141414107 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 30264267.260868706,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30261897.826088227 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150506070.19998097,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150496387.1999962 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 823618729.9999074,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 823546946.0000218 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4987870209.999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4987584357.999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 38666269358.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38663898255.999985 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "b23ad3c21485cdc14812f92cd08027e43e50ec15",
          "message": "Use an allocator wrapper for the literals vector that doesn't perform initialization",
          "timestamp": "2025-10-04T16:53:40+02:00",
          "tree_id": "5ab50ec8cc51f1191fd6bc8dfd7eaa463d5d150a",
          "url": "https://github.com/marcluque/YASER/commit/b23ad3c21485cdc14812f92cd08027e43e50ec15"
        },
        "date": 1759590067889,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 176.45167429081326,
            "unit": "ns/iter",
            "extra": "iterations: 3971592\ncpu: 176.41276445314628 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 549.1119339838967,
            "unit": "ns/iter",
            "extra": "iterations: 1269266\ncpu: 549.0591404796157 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112393.23341604542,
            "unit": "ns/iter",
            "extra": "iterations: 6045\ncpu: 112383.48320926387 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1638872.3199052238,
            "unit": "ns/iter",
            "extra": "iterations: 422\ncpu: 1638313.9763033178 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 27643926.576922912,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 27640740.538461532 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 882181305.9999926,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 882120657.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52210.76545698961,
            "unit": "ns/iter",
            "extra": "iterations: 13392\ncpu: 52208.26769713264 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51828.55475214273,
            "unit": "ns/iter",
            "extra": "iterations: 13415\ncpu: 51822.346328736516 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7367.066931325304,
            "unit": "ns/iter",
            "extra": "iterations: 95217\ncpu: 7366.8715670521 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1203077.37201366,
            "unit": "ns/iter",
            "extra": "iterations: 586\ncpu: 1202912.2389078506 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 238812494.66666552,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 238799121.66666627 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1529916.2620087469,
            "unit": "ns/iter",
            "extra": "iterations: 458\ncpu: 1529737.4803493428 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2007109.7586207082,
            "unit": "ns/iter",
            "extra": "iterations: 348\ncpu: 2007074.5258620717 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2568525.0851852163,
            "unit": "ns/iter",
            "extra": "iterations: 270\ncpu: 2568383.429629631 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 67154377.50000034,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67148946.99999991 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 48104636325.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 48097461389 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11428796401,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11428170236 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 18439952.31578937,
            "unit": "ns/iter",
            "extra": "iterations: 38\ncpu: 18429248.815789603 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 98097039268,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 98091958496 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1640904478.9999995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1640839976.9999847 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 53131897.76923038,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53127985.07692334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 147395117181.99997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 147386158092 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 14672563.666666841,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14671759.145832889 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 19497977.361110784,
            "unit": "ns/iter",
            "extra": "iterations: 36\ncpu: 19497013.111111034 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 56383535.08333201,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 56382490.41666654 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 70432039.29999891,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 70425796.20000425 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 107623.76140566892,
            "unit": "ns/iter",
            "extra": "iterations: 6488\ncpu: 107621.8064118323 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 419600.23205740366,
            "unit": "ns/iter",
            "extra": "iterations: 1672\ncpu: 419565.8630383003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3310169.391509531,
            "unit": "ns/iter",
            "extra": "iterations: 212\ncpu: 3310159.9150941055 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6168034.649122769,
            "unit": "ns/iter",
            "extra": "iterations: 114\ncpu: 6167688.640350601 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 141609226.20000064,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 141602517.19999903 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16003721006.999968,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16001489671.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14333.545411687337,
            "unit": "ns/iter",
            "extra": "iterations: 48787\ncpu: 14332.996904912463 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19428.23666112057,
            "unit": "ns/iter",
            "extra": "iterations: 36060\ncpu: 19427.106516916258 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48704.011976881724,
            "unit": "ns/iter",
            "extra": "iterations: 14361\ncpu: 48701.40693545049 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 260037.18624535826,
            "unit": "ns/iter",
            "extra": "iterations: 2690\ncpu: 260027.8152416367 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1525966.7908497225,
            "unit": "ns/iter",
            "extra": "iterations: 459\ncpu: 1525915.4248365725 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 6946244.128712779,
            "unit": "ns/iter",
            "extra": "iterations: 101\ncpu: 6945454.287128907 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 29708049.166667175,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29705496.875000864 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 147007658.40000257,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 146992728.39999366 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 799991029.0000116,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 799950978.9999592 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4820556686.000031,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4820272063.000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 37013090046.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 37011719330.00001 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "3b2ac4e760e9bbb30f5f38fbb727091de36dfee4",
          "message": "Remove noinit_allocator where not applicable",
          "timestamp": "2025-10-04T19:38:08+02:00",
          "tree_id": "d94aceeddbc78d1a9894df63662fcbbf01b4acf1",
          "url": "https://github.com/marcluque/YASER/commit/3b2ac4e760e9bbb30f5f38fbb727091de36dfee4"
        },
        "date": 1759599930406,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 181.46655899567406,
            "unit": "ns/iter",
            "extra": "iterations: 3984360\ncpu: 181.4162179120361 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 550.668030516326,
            "unit": "ns/iter",
            "extra": "iterations: 1274334\ncpu: 550.5151875410999 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 110927.08728466212,
            "unit": "ns/iter",
            "extra": "iterations: 6095\ncpu: 110917.94077112383 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1644871.9648711637,
            "unit": "ns/iter",
            "extra": "iterations: 427\ncpu: 1644713.9016393437 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28998264.269230407,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 28957296.23076925 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 960230043.9999851,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 960117161.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51942.89147574945,
            "unit": "ns/iter",
            "extra": "iterations: 13444\ncpu: 51922.22240404644 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52004.72767890329,
            "unit": "ns/iter",
            "extra": "iterations: 13429\ncpu: 51994.29667138283 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7662.6609563274205,
            "unit": "ns/iter",
            "extra": "iterations: 91705\ncpu: 7660.586511095359 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1189155.9392917275,
            "unit": "ns/iter",
            "extra": "iterations: 593\ncpu: 1189006.3962900485 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 243705950.0000013,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 243678982.66666663 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1509558.1149674621,
            "unit": "ns/iter",
            "extra": "iterations: 461\ncpu: 1509425.1193058577 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1986318.365439106,
            "unit": "ns/iter",
            "extra": "iterations: 353\ncpu: 1986094.5495750732 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2548921.683636329,
            "unit": "ns/iter",
            "extra": "iterations: 275\ncpu: 2548597.9309090953 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 66870309.18181915,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 66862563.1818182 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 51711317214.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 51705255788.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11691982416.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11690675462.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 18923367.72972938,
            "unit": "ns/iter",
            "extra": "iterations: 37\ncpu: 18921955.378378216 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 98908165869.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 98897786129 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1663142708.0000093,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1663009539.0000007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 53394417.23076823,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53389412.76923055 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 148125598922,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 148113369685 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 15297682.239131073,
            "unit": "ns/iter",
            "extra": "iterations: 46\ncpu: 15296793.282608999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 20968732.42424229,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 20966794.878788594 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 59325380.750001006,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 59322734.41666306 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 71668453.29999773,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 71660308.79999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 107424.40716463602,
            "unit": "ns/iter",
            "extra": "iterations: 6560\ncpu: 107417.52682927117 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 412291.81002951914,
            "unit": "ns/iter",
            "extra": "iterations: 1695\ncpu: 412237.1345132837 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3306795.693396171,
            "unit": "ns/iter",
            "extra": "iterations: 212\ncpu: 3306523.033018843 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6186849.283186303,
            "unit": "ns/iter",
            "extra": "iterations: 113\ncpu: 6186358.07964627 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 143706255.39999083,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 143697889.80000067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16205946403.999973,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16204780696.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14824.279560560293,
            "unit": "ns/iter",
            "extra": "iterations: 47242\ncpu: 14823.192392362793 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19746.675962816047,
            "unit": "ns/iter",
            "extra": "iterations: 35391\ncpu: 19745.52810036493 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48013.020272125905,
            "unit": "ns/iter",
            "extra": "iterations: 14552\ncpu: 48008.32669048772 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 254245.28514346675,
            "unit": "ns/iter",
            "extra": "iterations: 2753\ncpu: 254222.20632037538 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1507822.8021505515,
            "unit": "ns/iter",
            "extra": "iterations: 465\ncpu: 1507712.5698923972 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 6903133.9603959555,
            "unit": "ns/iter",
            "extra": "iterations: 101\ncpu: 6902819.099010041 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 29618963.37500036,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29616871.583333667 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 148189106.79998678,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 148174834.99999753 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 800169220.0000434,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 800105554.9999591 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4773394802.999973,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4773056811.999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 38328781245.99995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38325567734 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "779689280a096d88dd5b6bf2d4c165590da779bb",
          "message": "Add more benchmark history",
          "timestamp": "2025-10-04T19:40:26+02:00",
          "tree_id": "b7ee73b8017ea9152a95e4cdba6adcd7c178f8fe",
          "url": "https://github.com/marcluque/YASER/commit/779689280a096d88dd5b6bf2d4c165590da779bb"
        },
        "date": 1759600080907,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 180.924624196781,
            "unit": "ns/iter",
            "extra": "iterations: 3722826\ncpu: 180.8473366738064 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 549.5536507117711,
            "unit": "ns/iter",
            "extra": "iterations: 1100936\ncpu: 549.5370103257592 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 109415.28403163514,
            "unit": "ns/iter",
            "extra": "iterations: 5943\ncpu: 109413.73868416621 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1644744.564705835,
            "unit": "ns/iter",
            "extra": "iterations: 425\ncpu: 1644586.9341176471 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 30294496.291666914,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 30292667.458333347 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1184378648.9999957,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1184229703.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51774.81224818619,
            "unit": "ns/iter",
            "extra": "iterations: 13651\ncpu: 51764.33052523624 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51595.56254190584,
            "unit": "ns/iter",
            "extra": "iterations: 13423\ncpu: 51586.818892945004 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7663.329534251633,
            "unit": "ns/iter",
            "extra": "iterations: 92303\ncpu: 7660.730073778752 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 1196010.4889643495,
            "unit": "ns/iter",
            "extra": "iterations: 589\ncpu: 1195954.0611205418 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 267850246.49998945,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 267842796.00000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1531325.2975930031,
            "unit": "ns/iter",
            "extra": "iterations: 457\ncpu: 1531248.3522975908 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 2012883.918604699,
            "unit": "ns/iter",
            "extra": "iterations: 344\ncpu: 2012548.8459302294 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2583128.328413293,
            "unit": "ns/iter",
            "extra": "iterations: 271\ncpu: 2582893.0221402226 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 67464964.99999921,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67457634.19999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 55587087012.00004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 55581510179 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 11960585006.00003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11959802384.999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 18938122.35135169,
            "unit": "ns/iter",
            "extra": "iterations: 37\ncpu: 18936528.29729748 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 100247347176,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 100235207559.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 1748624847.0000873,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1748488742.9999957 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 56826366.769227065,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 56821361.84615362 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 150287407918,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 150274267744 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 15392975.488887511,
            "unit": "ns/iter",
            "extra": "iterations: 45\ncpu: 15391178.622221308 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 21168448.878790624,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 21166936.424242865 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 59963298.54545737,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 59956799.45454475 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 73809771.77778429,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 73804869.66666745 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 111026.61145388063,
            "unit": "ns/iter",
            "extra": "iterations: 6321\ncpu: 111022.46305963433 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 417381.94107144483,
            "unit": "ns/iter",
            "extra": "iterations: 1680\ncpu: 417355.4821428687 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3335881.152380742,
            "unit": "ns/iter",
            "extra": "iterations: 210\ncpu: 3335640.680952186 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 6372265.442478117,
            "unit": "ns/iter",
            "extra": "iterations: 113\ncpu: 6371596.451327278 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 145542320.200002,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 145535032.99999875 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 16740623465.999989,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 16739152982.000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14811.056857471185,
            "unit": "ns/iter",
            "extra": "iterations: 46854\ncpu: 14810.068916207814 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 19903.439829457704,
            "unit": "ns/iter",
            "extra": "iterations: 35416\ncpu: 19902.13999322317 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 48646.56555895313,
            "unit": "ns/iter",
            "extra": "iterations: 14384\ncpu: 48645.86895161624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 259110.60368324636,
            "unit": "ns/iter",
            "extra": "iterations: 2715\ncpu: 259077.39484344926 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1522905.5315903837,
            "unit": "ns/iter",
            "extra": "iterations: 459\ncpu: 1522764.233115574 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 6940857.247524163,
            "unit": "ns/iter",
            "extra": "iterations: 101\ncpu: 6940180.455445659 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 29803696.17391123,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 29802700.217391267 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_8_72vars_297clauses",
            "value": 150013209.60000157,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 150006460.80000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_9_90vars_415clauses",
            "value": 814653244.9999313,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 814553570.9999763 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_10_110vars_561clauses",
            "value": 4834935793,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4834658101.999991 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_11_132vars_738clauses",
            "value": 39198273811.00004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 39195491946.00001 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "a24170f994db5a8841debb735f96b2904c2c01b8",
          "message": "Temporarily disable further benchmarks; Also temporarily disable tests for pigeon hole N > 6",
          "timestamp": "2025-10-06T20:01:31+02:00",
          "tree_id": "3484772f61918d35011c51b62a06b4b402a98c1f",
          "url": "https://github.com/marcluque/YASER/commit/a24170f994db5a8841debb735f96b2904c2c01b8"
        },
        "date": 1759776572155,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 176.56803828466076,
            "unit": "ns/iter",
            "extra": "iterations: 3935571\ncpu: 176.55784738732956 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 548.6415407420832,
            "unit": "ns/iter",
            "extra": "iterations: 1277021\ncpu: 548.6026979979188 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 119687.84754742685,
            "unit": "ns/iter",
            "extra": "iterations: 5851\ncpu: 119672.07793539563 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1715400.3277511809,
            "unit": "ns/iter",
            "extra": "iterations: 418\ncpu: 1715123.8133971288 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 30488789.13636408,
            "unit": "ns/iter",
            "extra": "iterations: 22\ncpu: 30487192.272727266 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1118422185.0000143,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1118274688.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51900.46303818042,
            "unit": "ns/iter",
            "extra": "iterations: 13541\ncpu: 51898.85370356695 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52613.886204611124,
            "unit": "ns/iter",
            "extra": "iterations: 13577\ncpu: 52602.8493776239 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7450.490193760549,
            "unit": "ns/iter",
            "extra": "iterations: 93053\ncpu: 7449.155062168879 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 804139.5041518308,
            "unit": "ns/iter",
            "extra": "iterations: 843\ncpu: 803935.1767497038 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 155398165.2499985,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 155381715.4999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 1131846.7390599346,
            "unit": "ns/iter",
            "extra": "iterations: 617\ncpu: 1131790.244732577 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1861881.4373333713,
            "unit": "ns/iter",
            "extra": "iterations: 375\ncpu: 1861682.925333331 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 195366892.25000003,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 195355463.7499999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 88236992.12500103,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 88229676.37500012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 34933114495.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 34930170369 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 22177412624,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 22174184095.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 12710043.472727442,
            "unit": "ns/iter",
            "extra": "iterations: 55\ncpu: 12709585.599999813 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 2716557690596,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2716342749967.9995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 2273300276.0001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2273021207.0000563 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 12876439.925927723,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 12874116.166661527 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 17087864.56097963,
            "unit": "ns/iter",
            "extra": "iterations: 41\ncpu: 17086604.804883726 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 16599615.142857665,
            "unit": "ns/iter",
            "extra": "iterations: 42\ncpu: 16598907.309528276 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 148184285.80001637,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 148169262.8000019 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 211726286.00000584,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 211714316.33335185 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 89054.01069180085,
            "unit": "ns/iter",
            "extra": "iterations: 7950\ncpu: 89041.9286792647 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 274098.5675569257,
            "unit": "ns/iter",
            "extra": "iterations: 2546\ncpu: 274082.0526315215 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 3975133.3749997932,
            "unit": "ns/iter",
            "extra": "iterations: 176\ncpu: 3974793.3920466495 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 3743858.395721187,
            "unit": "ns/iter",
            "extra": "iterations: 187\ncpu: 3743765.4385025464 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 51590771.285711005,
            "unit": "ns/iter",
            "extra": "iterations: 14\ncpu: 51585079.21428931 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 36225186001.99965,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 36222971631.00029 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14666.976093198478,
            "unit": "ns/iter",
            "extra": "iterations: 47727\ncpu: 14666.404969933963 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 18235.31284901312,
            "unit": "ns/iter",
            "extra": "iterations: 38501\ncpu: 18234.473753928152 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 38902.28155554117,
            "unit": "ns/iter",
            "extra": "iterations: 18000\ncpu: 38900.53288889956 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 152297.17263834408,
            "unit": "ns/iter",
            "extra": "iterations: 4605\ncpu: 152280.99630840163 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1653581.3436023253,
            "unit": "ns/iter",
            "extra": "iterations: 422\ncpu: 1653425.9052131048 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 39955255.23530031,
            "unit": "ns/iter",
            "extra": "iterations: 17\ncpu: 39952049.99998403 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "bf85d9c0aab022a3674dedb0b33e32d18f9e666e",
          "message": "Revert \"Temporarily disable further benchmarks; Also temporarily disable tests for pigeon hole N > 6\"\n\nThis reverts commit a24170f994db5a8841debb735f96b2904c2c01b8.",
          "timestamp": "2025-10-06T21:11:18+02:00",
          "tree_id": "ddf78d4a2a1ff6b26ec7027829a039f2c273a0ee",
          "url": "https://github.com/marcluque/YASER/commit/bf85d9c0aab022a3674dedb0b33e32d18f9e666e"
        },
        "date": 1759780674191,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 176.90537505288728,
            "unit": "ns/iter",
            "extra": "iterations: 4018993\ncpu: 176.89440713133865 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 558.0698836847065,
            "unit": "ns/iter",
            "extra": "iterations: 1259593\ncpu: 557.9856247216361 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112749.31874405693,
            "unit": "ns/iter",
            "extra": "iterations: 6306\ncpu: 112732.96622264507 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1624291.212264226,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1624058.6745283017 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 29078400.560001682,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 29076533.279999986 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 1096032328.9999678,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1095863600.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 51947.71396664314,
            "unit": "ns/iter",
            "extra": "iterations: 13432\ncpu: 51928.70183144727 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51769.59421275417,
            "unit": "ns/iter",
            "extra": "iterations: 13236\ncpu: 51757.99962224241 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7399.43387668664,
            "unit": "ns/iter",
            "extra": "iterations: 93923\ncpu: 7398.59588173291 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 766480.4803493065,
            "unit": "ns/iter",
            "extra": "iterations: 916\ncpu: 766307.9978165937 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 139165024.49998802,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 139156773.75000036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 983541.9255617975,
            "unit": "ns/iter",
            "extra": "iterations: 712\ncpu: 983500.4971910111 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1608667.5435780382,
            "unit": "ns/iter",
            "extra": "iterations: 436\ncpu: 1608506.4036697224 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 170807830.24999845,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 170789104.49999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 75231503.44444376,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 75225675.11111116 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 33340771335,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 33333978179 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 806606601.999988,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 806468608.000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 5447709.307692059,
            "unit": "ns/iter",
            "extra": "iterations: 130\ncpu: 5446564.4076922955 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 14416610347.000074,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 14410996781.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 80268539.33333516,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 80259636.33333392 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 12953800.547170173,
            "unit": "ns/iter",
            "extra": "iterations: 53\ncpu: 12952906.377358537 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 2654324741325.9995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2654009853292 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 12904576.444447635,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 12903203.999999108 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 10196911.884063212,
            "unit": "ns/iter",
            "extra": "iterations: 69\ncpu: 10195812.565216066 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 61523774.18179226,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 61520102.636388235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 17669619.874993715,
            "unit": "ns/iter",
            "extra": "iterations: 40\ncpu: 17667734.050007768 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 87459.12137431986,
            "unit": "ns/iter",
            "extra": "iterations: 8033\ncpu: 87444.44491470081 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 268347.2629969916,
            "unit": "ns/iter",
            "extra": "iterations: 2616\ncpu: 268308.97897559643 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 2915515.39583376,
            "unit": "ns/iter",
            "extra": "iterations: 240\ncpu: 2915152.8958342015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 2592038.040740119,
            "unit": "ns/iter",
            "extra": "iterations: 270\ncpu: 2591726.055554857 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 14159250.530610735,
            "unit": "ns/iter",
            "extra": "iterations: 49\ncpu: 14158026.897960981 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2257782753.999891,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2257589521.999762 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14531.742902905979,
            "unit": "ns/iter",
            "extra": "iterations: 48083\ncpu: 14530.889441177282 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 18130.565657618085,
            "unit": "ns/iter",
            "extra": "iterations: 38617\ncpu: 18129.732682492442 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 37549.29028798246,
            "unit": "ns/iter",
            "extra": "iterations: 18647\ncpu: 37547.28803561599 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 127339.05453881736,
            "unit": "ns/iter",
            "extra": "iterations: 5464\ncpu: 127329.19747435582 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1431416.2862987497,
            "unit": "ns/iter",
            "extra": "iterations: 489\ncpu: 1431276.7811857613 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 36780232.6315876,
            "unit": "ns/iter",
            "extra": "iterations: 19\ncpu: 36779174.263158076 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 3979121277.000104,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3978873314.9998736 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "e4b0d8bee1e23465070a83d048ae40ec5bdc078e",
          "message": "Enable more benchmarks for benchmarks workflow",
          "timestamp": "2025-10-06T21:25:01+02:00",
          "tree_id": "c1fb0883a2d3dbb59fd0a5868921f77d16bf54a8",
          "url": "https://github.com/marcluque/YASER/commit/e4b0d8bee1e23465070a83d048ae40ec5bdc078e"
        },
        "date": 1759781530426,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 174.5156447540974,
            "unit": "ns/iter",
            "extra": "iterations: 3822783\ncpu: 174.51050321192702 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 551.9122207296887,
            "unit": "ns/iter",
            "extra": "iterations: 1270767\ncpu: 551.8981481262891 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 112432.80455196573,
            "unit": "ns/iter",
            "extra": "iterations: 6283\ncpu: 112428.63647938878 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1645191.2348837175,
            "unit": "ns/iter",
            "extra": "iterations: 430\ncpu: 1644862.2069767448 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 27831637.230769083,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 27831012.807692315 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 959748318.0000026,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 959651672.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52116.611827876965,
            "unit": "ns/iter",
            "extra": "iterations: 13409\ncpu: 52110.85017525539 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 52944.99002512218,
            "unit": "ns/iter",
            "extra": "iterations: 13534\ncpu: 52931.60144820451 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7298.678110512357,
            "unit": "ns/iter",
            "extra": "iterations: 95772\ncpu: 7298.172242409055 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 785672.0223463785,
            "unit": "ns/iter",
            "extra": "iterations: 895\ncpu: 785549.8201117311 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 141677028.49999842,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 141645911.74999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 993296.7268847952,
            "unit": "ns/iter",
            "extra": "iterations: 703\ncpu: 993292.8022759593 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1624083.8955916613,
            "unit": "ns/iter",
            "extra": "iterations: 431\ncpu: 1623979.914153132 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 175433878.99999985,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 175421976.50000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 76340622.99999933,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 76339055.77777769 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 35564287283,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 35561062658.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 814745755.0000042,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 814704626.9999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 5510284.12598427,
            "unit": "ns/iter",
            "extra": "iterations: 127\ncpu: 5510034.275590569 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1357095553.9999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1356998562.9999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 14594100374.000008,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 14591986522 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 79156548.66666777,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 79150296.33333385 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 26455252118.999992,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 26447177527.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 13432622.773585077,
            "unit": "ns/iter",
            "extra": "iterations: 53\ncpu: 13432136.981132071 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 15413609338.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 15412577690.000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 20001985534,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 20000587628.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 34562945934,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 34559705318.999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 38515092784.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 38512326027.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 2558827699910,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2558622194987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 13026105.129626928,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 13025437.851848876 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 10338713.79411935,
            "unit": "ns/iter",
            "extra": "iterations: 68\ncpu: 10337479.79411547 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 61737979.9090982,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 61732186.27273772 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 17644623.575006336,
            "unit": "ns/iter",
            "extra": "iterations: 40\ncpu: 17642007.77499809 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 89280.52487526754,
            "unit": "ns/iter",
            "extra": "iterations: 7819\ncpu: 89277.46016112558 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 270710.6960897497,
            "unit": "ns/iter",
            "extra": "iterations: 2583\ncpu: 270697.86759567936 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 2936511.373949726,
            "unit": "ns/iter",
            "extra": "iterations: 238\ncpu: 2936343.5504200724 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 2618792.616542287,
            "unit": "ns/iter",
            "extra": "iterations: 266\ncpu: 2618596.1503757373 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 14292746.020406151,
            "unit": "ns/iter",
            "extra": "iterations: 49\ncpu: 14291191.081629593 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2263948921.000065,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2263769186.99998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3864262223.0004234,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3864039081.0001006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14691.525042525986,
            "unit": "ns/iter",
            "extra": "iterations: 47619\ncpu: 14691.456162450211 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 18097.057775113717,
            "unit": "ns/iter",
            "extra": "iterations: 38321\ncpu: 18095.22872576746 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 37911.63164140166,
            "unit": "ns/iter",
            "extra": "iterations: 18539\ncpu: 37910.58455149383 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 126893.3312783179,
            "unit": "ns/iter",
            "extra": "iterations: 5515\ncpu: 126868.24750679423 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1446910.5991734932,
            "unit": "ns/iter",
            "extra": "iterations: 484\ncpu: 1446827.5351247925 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 38254377.05556093,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 38250072.77777735 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 4672795294.000025,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4672392971.000135 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "0339fe1beb5c3b1f6944c38c51d01cb8106b5697",
          "message": "Remove pigeon hole N=7 from tests",
          "timestamp": "2025-10-06T22:13:32+02:00",
          "tree_id": "1574987bfaf2968044ae2eacca0d6c2ed8fee6f8",
          "url": "https://github.com/marcluque/YASER/commit/0339fe1beb5c3b1f6944c38c51d01cb8106b5697"
        },
        "date": 1759784434061,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_Resolution/3/5",
            "value": 178.55516853258197,
            "unit": "ns/iter",
            "extra": "iterations: 3932296\ncpu: 178.54148416090754 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10/10",
            "value": 559.4897143972698,
            "unit": "ns/iter",
            "extra": "iterations: 1254715\ncpu: 559.4200340316327 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/1000",
            "value": 111740.75720620756,
            "unit": "ns/iter",
            "extra": "iterations: 6314\ncpu: 111731.30788723475 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/10000/10000",
            "value": 1651787.7035293542,
            "unit": "ns/iter",
            "extra": "iterations: 425\ncpu: 1651578.468235294 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/100000/100000",
            "value": 28866678.360000152,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28863569.039999995 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000000/1000000",
            "value": 978351212.0000068,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 978224357.9999994 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/5/1000",
            "value": 52037.450578607946,
            "unit": "ns/iter",
            "extra": "iterations: 13567\ncpu: 52034.28259747917 ns\nthreads: 1"
          },
          {
            "name": "BM_Resolution/1000/5",
            "value": 51877.43673104163,
            "unit": "ns/iter",
            "extra": "iterations: 13411\ncpu: 51873.66833196631 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7441.289925793826,
            "unit": "ns/iter",
            "extra": "iterations: 94062\ncpu: 7440.784546363045 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 795975.2305084736,
            "unit": "ns/iter",
            "extra": "iterations: 885\ncpu: 795915.666666666 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 136374664.49999636,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 136353683.49999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 993374.9133522437,
            "unit": "ns/iter",
            "extra": "iterations: 704\ncpu: 993327.772727272 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 1625734.4501160297,
            "unit": "ns/iter",
            "extra": "iterations: 431\ncpu: 1625660.3039443134 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 175889012.25001052,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 175872323.4999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 76630926.44444053,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 76628647.33333328 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 35381703571,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 35378370405 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 801700836.9999985,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 801625135.0000019 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 5562126.626983855,
            "unit": "ns/iter",
            "extra": "iterations: 126\ncpu: 5561260.134920624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1276021452.000009,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1275936969 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 14582223966.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 14580977805.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 78230559.22222011,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 78226193.22222124 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 26855358646.00001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 26849412838.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 12819602.581819046,
            "unit": "ns/iter",
            "extra": "iterations: 55\ncpu: 12818442.400000084 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 15726828264.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 15721120279.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 19624155355.99996,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 19622921153.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 34770577618.00006,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 34768592623.000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 37986046585.99993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 37983427929.000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_13_sat_13215vars_65728clauses",
            "value": 2548268521662,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2548049723493 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 13064145.35184996,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 13063178.462962914 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 10321861.72059322,
            "unit": "ns/iter",
            "extra": "iterations: 68\ncpu: 10321202.573530119 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 61970309.181808926,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 61967430.72727755 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 17657746.999998383,
            "unit": "ns/iter",
            "extra": "iterations: 40\ncpu: 17656559.549993746 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 87683.68052764729,
            "unit": "ns/iter",
            "extra": "iterations: 7960\ncpu: 87680.23128138782 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 267438.39223307127,
            "unit": "ns/iter",
            "extra": "iterations: 2575\ncpu: 267427.9751456586 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 2947458.1764695947,
            "unit": "ns/iter",
            "extra": "iterations: 238\ncpu: 2947363.5504186745 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 2610245.3619407592,
            "unit": "ns/iter",
            "extra": "iterations: 268\ncpu: 2610090.141790501 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 14281120.755102314,
            "unit": "ns/iter",
            "extra": "iterations: 49\ncpu: 14280480.265305026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2263710078.999793,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2263533274.999645 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3837482808.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3837260552.9998507 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14880.13835827173,
            "unit": "ns/iter",
            "extra": "iterations: 47377\ncpu: 14878.912109248466 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 18563.161837606745,
            "unit": "ns/iter",
            "extra": "iterations: 37723\ncpu: 18562.107175997142 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 38041.12905691479,
            "unit": "ns/iter",
            "extra": "iterations: 18302\ncpu: 38038.57206864013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 127041.00672978259,
            "unit": "ns/iter",
            "extra": "iterations: 5498\ncpu: 127037.08657693579 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 1441617.244856029,
            "unit": "ns/iter",
            "extra": "iterations: 486\ncpu: 1441503.997942392 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 38542841.72222025,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 38540584.833324626 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 4719312862.000152,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4719060630.000058 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "7f5a81c0d6bcd96add2125741caee342117e8ddc",
          "message": "Improve binary resolve function",
          "timestamp": "2025-10-13T01:15:38+02:00",
          "tree_id": "ebd92f2261d4ac99eaf95337b9495a7095a9b906",
          "url": "https://github.com/marcluque/YASER/commit/7f5a81c0d6bcd96add2125741caee342117e8ddc"
        },
        "date": 1760311123575,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7481.149799163106,
            "unit": "ns/iter",
            "extra": "iterations: 94106\ncpu: 7481.0949142456375 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 776899.1350164976,
            "unit": "ns/iter",
            "extra": "iterations: 911\ncpu: 776830.4346871568 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 152539796.49999395,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 152531823.75000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 429132.4291845515,
            "unit": "ns/iter",
            "extra": "iterations: 1631\ncpu: 429059.2489270387 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 823347.9529964743,
            "unit": "ns/iter",
            "extra": "iterations: 851\ncpu: 823324.4653348996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 185555124.49999866,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 185537911.5000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 90484288.71428119,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 90480023.28571427 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 62179000163.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 62168097323.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 692213373.0000155,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 692151623.0000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 4691547.516778346,
            "unit": "ns/iter",
            "extra": "iterations: 149\ncpu: 4691067.771812027 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1375564945.0000079,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1375420030.0000007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1235657618.0000048,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1235575753.9999957 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 27745753.000001516,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 27742692.439999815 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 4265002970.000012,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4262820327 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 12344546.824562129,
            "unit": "ns/iter",
            "extra": "iterations: 57\ncpu: 12343506.280701712 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 6447657916.999958,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6446838985.999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 9613803025.999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 9612913876.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1987668748.9999654,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1987400629.9999962 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2800794479.999979,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2800384330 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 6117397.201754265,
            "unit": "ns/iter",
            "extra": "iterations: 114\ncpu: 6116796.438596557 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 6477063.324074568,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6476099.685185128 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 14627278.562500125,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14626010.250000061 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 10476826.26865616,
            "unit": "ns/iter",
            "extra": "iterations: 67\ncpu: 10476614.462686568 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 83250.94733096228,
            "unit": "ns/iter",
            "extra": "iterations: 8430\ncpu: 83242.57544484017 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 250791.9665587832,
            "unit": "ns/iter",
            "extra": "iterations: 2781\ncpu: 250777.45235526428 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1665416.373809524,
            "unit": "ns/iter",
            "extra": "iterations: 420\ncpu: 1665213.2214285792 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1623382.7199073667,
            "unit": "ns/iter",
            "extra": "iterations: 432\ncpu: 1623248.1874999958 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 9708294.10958882,
            "unit": "ns/iter",
            "extra": "iterations: 73\ncpu: 9707548.164383624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1860917413.999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1860670286.0000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2332517737.9999785,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2332230480.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14823.648575648593,
            "unit": "ns/iter",
            "extra": "iterations: 47390\ncpu: 14822.735767039372 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 17520.30071928056,
            "unit": "ns/iter",
            "extra": "iterations: 39901\ncpu: 17517.700258138742 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 24952.06747898138,
            "unit": "ns/iter",
            "extra": "iterations: 28068\ncpu: 24949.911678780067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 60603.849948079136,
            "unit": "ns/iter",
            "extra": "iterations: 11556\ncpu: 60601.34112149455 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 782728.9062500218,
            "unit": "ns/iter",
            "extra": "iterations: 896\ncpu: 782597.2890624922 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 21716763.32258057,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 21715364.000000235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2317971416.0000343,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2317716442.0000052 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "70fdab2e0cf6405edc672f7450a819b751fc6ceb",
          "message": "Improve binary resolve function",
          "timestamp": "2025-10-13T01:40:13+02:00",
          "tree_id": "2f0cf4909f418b005e3683baceb7f53639cc9dd4",
          "url": "https://github.com/marcluque/YASER/commit/70fdab2e0cf6405edc672f7450a819b751fc6ceb"
        },
        "date": 1760312609412,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7508.141361646753,
            "unit": "ns/iter",
            "extra": "iterations: 94092\ncpu: 7507.084725587724 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 775188.0967033445,
            "unit": "ns/iter",
            "extra": "iterations: 910\ncpu: 775068.1769230767 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 144657721.99997672,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 144639806.49999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 433999.3768025378,
            "unit": "ns/iter",
            "extra": "iterations: 1595\ncpu: 433943.1918495298 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 828929.7884161025,
            "unit": "ns/iter",
            "extra": "iterations: 846\ncpu: 828881.3735224586 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 194292259.00000802,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 194262881.75000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 90207249.62499571,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 90198136.62499999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 93231092687.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 93214532542 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 721462358.9999292,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 721378022.0000104 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 4719172.328858553,
            "unit": "ns/iter",
            "extra": "iterations: 149\ncpu: 4718458.073825508 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1363020502.0000403,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1362885745.9999893 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1315846797.9999387,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1315698645.000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 28638879.959999032,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28637026.839999747 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 4356506550.999939,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4356046289.000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 12599401.870370794,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 12597696.037036913 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 6498152473.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6497552252.999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 10260033722.999992,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 10258782468.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2054214496.9999754,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2053938501.0000045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2827369926.000074,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2826885903.0000043 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 6070241.252173811,
            "unit": "ns/iter",
            "extra": "iterations: 115\ncpu: 6069217.60869578 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 6479255.787036629,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6478621.138888669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 14680796.416667381,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14680036.854166782 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 10625630.060605034,
            "unit": "ns/iter",
            "extra": "iterations: 66\ncpu: 10624442.01515129 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 85563.11902154509,
            "unit": "ns/iter",
            "extra": "iterations: 8217\ncpu: 85556.48180601279 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 252385.89915966365,
            "unit": "ns/iter",
            "extra": "iterations: 2737\ncpu: 252364.26708074787 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1687140.389423055,
            "unit": "ns/iter",
            "extra": "iterations: 416\ncpu: 1686912.7788461733 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1620784.141531238,
            "unit": "ns/iter",
            "extra": "iterations: 431\ncpu: 1620568.9466357036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 9746715.12499962,
            "unit": "ns/iter",
            "extra": "iterations: 72\ncpu: 9745629.791666884 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1898520475.0000548,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1898173692.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2447974369.999997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2447657230.0000043 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14703.265834489597,
            "unit": "ns/iter",
            "extra": "iterations: 47586\ncpu: 14700.68791241123 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 17681.38332207437,
            "unit": "ns/iter",
            "extra": "iterations: 39969\ncpu: 17678.100227676383 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 25676.91244137628,
            "unit": "ns/iter",
            "extra": "iterations: 27079\ncpu: 25674.70977510206 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 66994.3038119799,
            "unit": "ns/iter",
            "extra": "iterations: 10467\ncpu: 66985.66590236101 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 810424.0207611939,
            "unit": "ns/iter",
            "extra": "iterations: 867\ncpu: 810362.7762399067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 22854605.58064481,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22852317.41935483 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2488499539.999907,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2488157900.999994 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "7b99042f05c6c379f557fda9b05efea4ee2c5689",
          "message": "Use GCC 16 for benchmarks",
          "timestamp": "2026-10-24T01:28:08+02:00",
          "tree_id": "f21e8a190c4a6990d1131b736741822022deb24d",
          "url": "https://github.com/marcluque/YASER/commit/7b99042f05c6c379f557fda9b05efea4ee2c5689"
        },
        "date": 1792798313902,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7998.744315001313,
            "unit": "ns/iter",
            "extra": "iterations: 94679\ncpu: 7998.39400500639 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 788437.438616071,
            "unit": "ns/iter",
            "extra": "iterations: 896\ncpu: 788116.5993303572 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 139533878.24999908,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 139521493.25000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 439707.6732610097,
            "unit": "ns/iter",
            "extra": "iterations: 1567\ncpu: 439658.6955966815 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 847010.0036101186,
            "unit": "ns/iter",
            "extra": "iterations: 831\ncpu: 846961.6028880863 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 201503824.66666391,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 201472295 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 94831381.8571417,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 94814131.57142857 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 85485981748,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 85474666793.00002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 841484895.0000077,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 841389180.9999967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 4916750.9160838965,
            "unit": "ns/iter",
            "extra": "iterations: 143\ncpu: 4915939.230769255 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1586352064.0000105,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1586178259.0000076 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1599751559.9999871,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1599596708.0000072 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 32582289.999999925,
            "unit": "ns/iter",
            "extra": "iterations: 22\ncpu: 32578114.318182312 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 5967199292.000004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5965383217.0000105 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 14215774.059999831,
            "unit": "ns/iter",
            "extra": "iterations: 50\ncpu: 14214566.120000143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 8169754433.999998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 8168709605.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 11962220995.999985,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 11957556685.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2414050328.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2413747954.999991 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3239678070.999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3239389617.99999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 7005642.879999812,
            "unit": "ns/iter",
            "extra": "iterations: 100\ncpu: 7004967.999999963 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 7488554.290322583,
            "unit": "ns/iter",
            "extra": "iterations: 93\ncpu: 7487790.129032333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 17723400.89743588,
            "unit": "ns/iter",
            "extra": "iterations: 39\ncpu: 17722465.794871565 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 11307172.66129057,
            "unit": "ns/iter",
            "extra": "iterations: 62\ncpu: 11306188.225806441 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 85045.76461988212,
            "unit": "ns/iter",
            "extra": "iterations: 8208\ncpu: 84947.27132066492 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 259195.15586820536,
            "unit": "ns/iter",
            "extra": "iterations: 2701\ncpu: 259173.78267308522 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1729324.8419753406,
            "unit": "ns/iter",
            "extra": "iterations: 405\ncpu: 1729261.750617219 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1683021.5995145652,
            "unit": "ns/iter",
            "extra": "iterations: 412\ncpu: 1682865.8810680136 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 10639560.515151268,
            "unit": "ns/iter",
            "extra": "iterations: 66\ncpu: 10638205.166666618 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2109911167.9999964,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2109734651.999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2959720638.999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2959490740.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14860.996652045511,
            "unit": "ns/iter",
            "extra": "iterations: 47193\ncpu: 14860.019049435368 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 17653.599449466645,
            "unit": "ns/iter",
            "extra": "iterations: 39598\ncpu: 17653.15962927464 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 25533.237137852913,
            "unit": "ns/iter",
            "extra": "iterations: 27406\ncpu: 25529.81310661933 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 67668.01312208368,
            "unit": "ns/iter",
            "extra": "iterations: 10288\ncpu: 67665.31347200426 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 810961.5456674435,
            "unit": "ns/iter",
            "extra": "iterations: 854\ncpu: 810897.7365339621 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 22874032.258064218,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22873154.096774235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2518744902.0000086,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2518597547.000013 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "3d58e6f6c6ad2a3ec302ed872cdd1c7f7a563951",
          "message": "Make Clause a strong type",
          "timestamp": "2026-10-24T18:43:15+02:00",
          "tree_id": "88aa79e2c55fcb4be46e054b623ab67299ee779d",
          "url": "https://github.com/marcluque/YASER/commit/3d58e6f6c6ad2a3ec302ed872cdd1c7f7a563951"
        },
        "date": 1792860465273,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7522.482289029597,
            "unit": "ns/iter",
            "extra": "iterations: 94800\ncpu: 7521.810938818567 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 928378.044795796,
            "unit": "ns/iter",
            "extra": "iterations: 759\ncpu: 928285.8168642952 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 684555368.9999946,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 684376020.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 452267.31052291545,
            "unit": "ns/iter",
            "extra": "iterations: 1549\ncpu: 452107.4247901872 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 871808.9751243902,
            "unit": "ns/iter",
            "extra": "iterations: 804\ncpu: 871520.4552238809 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 216260201.00000194,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 216201504.00000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 98085116.71428528,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 98071970.42857143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 111519256193,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 111510518856 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 1057094290.0000091,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1057050142.9999979 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 16179702.476190442,
            "unit": "ns/iter",
            "extra": "iterations: 42\ncpu: 16176062.285714194 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 2019474745.999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2019243153.000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 2145185595.0000153,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2144975837.9999936 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 165259216.24999994,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 165251718.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 6331526253.999982,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6329226777.000016 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 132701758.00000174,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 132663560.20000103 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 8907201877.000006,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 8903356925.999987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 13363744099.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 13360697274.000017 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 3071633999.9999604,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3071380942.000019 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3903399401.0000014,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3901610013.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 7958627.806818765,
            "unit": "ns/iter",
            "extra": "iterations: 88\ncpu: 7954666.47727268 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 8618701.759494025,
            "unit": "ns/iter",
            "extra": "iterations: 79\ncpu: 8616014.784810003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 21892901.968751486,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21888777.93749988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 47033760.93333418,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 47031408.19999968 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 86703.22107969207,
            "unit": "ns/iter",
            "extra": "iterations: 8169\ncpu: 86670.10466397219 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 268723.2841781942,
            "unit": "ns/iter",
            "extra": "iterations: 2604\ncpu: 268660.78341013636 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1983458.3618234012,
            "unit": "ns/iter",
            "extra": "iterations: 351\ncpu: 1983111.5185185447 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1857872.0132275464,
            "unit": "ns/iter",
            "extra": "iterations: 378\ncpu: 1857682.0740740218 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 15854701.488888169,
            "unit": "ns/iter",
            "extra": "iterations: 45\ncpu: 15853127.155555865 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2193182783.999987,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2192929189.0000114 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3301621479.000005,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3301366821.999977 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14835.486692257591,
            "unit": "ns/iter",
            "extra": "iterations: 47153\ncpu: 14829.409602783004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 17786.888164354095,
            "unit": "ns/iter",
            "extra": "iterations: 39719\ncpu: 17781.497746670553 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 25792.46146765336,
            "unit": "ns/iter",
            "extra": "iterations: 27159\ncpu: 25788.578666372945 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 73792.54811217853,
            "unit": "ns/iter",
            "extra": "iterations: 10091\ncpu: 73785.2027549294 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 842934.6058041364,
            "unit": "ns/iter",
            "extra": "iterations: 827\ncpu: 842890.1970979465 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 25482165.444444675,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 25478827.111111578 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 3168579343.000033,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3168291857.000014 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "e622f9378aa71340c7d1d11ff27845145a355edc",
          "message": "Fix VERIFY macros for release build",
          "timestamp": "2026-10-24T22:52:52+02:00",
          "tree_id": "4d91eec6f19115dee2b945b216b43fdba23366e4",
          "url": "https://github.com/marcluque/YASER/commit/e622f9378aa71340c7d1d11ff27845145a355edc"
        },
        "date": 1792875404697,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 5642.807660684579,
            "unit": "ns/iter",
            "extra": "iterations: 126490\ncpu: 5641.133030279074 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 547049.6434231414,
            "unit": "ns/iter",
            "extra": "iterations: 1262\ncpu: 546973.5142630746 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 529498644.00000024,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 529318452.00000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 268456.7637450222,
            "unit": "ns/iter",
            "extra": "iterations: 2510\ncpu: 268360.2848605577 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 608981.1264266872,
            "unit": "ns/iter",
            "extra": "iterations: 1139\ncpu: 608770.8832309045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 154324363.79999787,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 154273181.60000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 73616959.40000032,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 73613892.29999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 102979088199,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 102961608509 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 701998943.0000067,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 701911633.9999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 11783360.816666761,
            "unit": "ns/iter",
            "extra": "iterations: 60\ncpu: 11775123.050000029 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1423577657.9999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1423416171.999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1552459048.9999924,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1552139815.9999933 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 122609879.20000163,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 122590891.19999942 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 4318941095.000013,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4317033526.000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 100520716.28571264,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 100500596.71428561 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 6462928554.000001,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6461840934.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 10238993298.999987,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 10237295994.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2296696453.999999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2295411075.0000043 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2812398663.0000105,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2811852918.999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 5067137.507462669,
            "unit": "ns/iter",
            "extra": "iterations: 134\ncpu: 5066667.552238773 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 5189749.757575717,
            "unit": "ns/iter",
            "extra": "iterations: 132\ncpu: 5187005.704545663 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 14472662.687500322,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14471375.291667126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 34905107.60000092,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 34882324.80000022 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 51483.22767658875,
            "unit": "ns/iter",
            "extra": "iterations: 13506\ncpu: 51462.9339552791 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 151045.1018299235,
            "unit": "ns/iter",
            "extra": "iterations: 4645\ncpu: 151032.61743810697 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1183217.9006734008,
            "unit": "ns/iter",
            "extra": "iterations: 594\ncpu: 1183123.057239075 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1135717.045234237,
            "unit": "ns/iter",
            "extra": "iterations: 619\ncpu: 1135630.0339257072 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 10624175.447761096,
            "unit": "ns/iter",
            "extra": "iterations: 67\ncpu: 10603836.194030013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1477917875.9999921,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1477744658.9999955 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2177460785.0000224,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2177081742.000013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 11681.692131449458,
            "unit": "ns/iter",
            "extra": "iterations: 59795\ncpu: 11676.955380884652 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 13271.774528356105,
            "unit": "ns/iter",
            "extra": "iterations: 52317\ncpu: 13271.618556109579 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 17890.150233680284,
            "unit": "ns/iter",
            "extra": "iterations: 39798\ncpu: 17887.749560279688 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 42921.43752696799,
            "unit": "ns/iter",
            "extra": "iterations: 16223\ncpu: 42917.70369228868 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 589229.619006861,
            "unit": "ns/iter",
            "extra": "iterations: 1168\ncpu: 589151.9392123313 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 19236995.459459957,
            "unit": "ns/iter",
            "extra": "iterations: 37\ncpu: 19235727.459459126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2042805135.9999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2041983878.9999857 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "c733014782a875beeed6b650eb0b7d62738ed7f5",
          "message": "Fix dimacs printing for certificates",
          "timestamp": "2026-10-25T00:09:19+02:00",
          "tree_id": "aaf403b222c09a783dd44bb46da2c75cc890a15a",
          "url": "https://github.com/marcluque/YASER/commit/c733014782a875beeed6b650eb0b7d62738ed7f5"
        },
        "date": 1792880020345,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7137.507229896089,
            "unit": "ns/iter",
            "extra": "iterations: 95852\ncpu: 7137.029900262906 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 889873.5642023284,
            "unit": "ns/iter",
            "extra": "iterations: 771\ncpu: 889739.0337224384 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 672860370.0000093,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 672812725 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 447572.3884984011,
            "unit": "ns/iter",
            "extra": "iterations: 1565\ncpu: 447555.0063897762 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 862341.9407407419,
            "unit": "ns/iter",
            "extra": "iterations: 810\ncpu: 862290.7407407403 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 217899548.9999996,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 217852457.33333328 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 99788773.99999979,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 99782133.42857143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 103993103730.99998,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 103983034609 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 1044028991.0000046,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1043857429.0000134 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 16392301.023255756,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16387655.488372182 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1971041942.9999888,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1970755668.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 2089101067.0000014,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2085726919.0000095 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 167144556.00000378,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 167040513.74999908 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 6222469622.999995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6221965134.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 133088001.9999995,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 133075619.99999961 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 8430662939.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 8427118770.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 12727661608.999994,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12724478204.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2927640064.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2926433895.999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3777599847.9999657,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3777171697 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 7590419.97777735,
            "unit": "ns/iter",
            "extra": "iterations: 90\ncpu: 7589770.344444307 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 8294337.702380972,
            "unit": "ns/iter",
            "extra": "iterations: 84\ncpu: 8290942.6428572135 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 21536815.484849244,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 21534603.515151087 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 46324565.066663586,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 46323675.200000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 85978.66593110148,
            "unit": "ns/iter",
            "extra": "iterations: 8157\ncpu: 85955.38850067361 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 266156.2851710944,
            "unit": "ns/iter",
            "extra": "iterations: 2630\ncpu: 266118.9779467664 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1923463.101408429,
            "unit": "ns/iter",
            "extra": "iterations: 355\ncpu: 1923260.1014084755 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1808018.8226220317,
            "unit": "ns/iter",
            "extra": "iterations: 389\ncpu: 1807863.6606684164 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 15482798.739131082,
            "unit": "ns/iter",
            "extra": "iterations: 46\ncpu: 15481358.60869531 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2183964386.000014,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2183793244.0000143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3241469661.9999857,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3241010192.0000043 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14882.19680839798,
            "unit": "ns/iter",
            "extra": "iterations: 47437\ncpu: 14877.047536732793 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 17704.156514937564,
            "unit": "ns/iter",
            "extra": "iterations: 39632\ncpu: 17699.59520084793 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 25427.573903213328,
            "unit": "ns/iter",
            "extra": "iterations: 27421\ncpu: 25421.741329638357 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 68481.10751535675,
            "unit": "ns/iter",
            "extra": "iterations: 10259\ncpu: 68473.400721319 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 847551.4247893837,
            "unit": "ns/iter",
            "extra": "iterations: 831\ncpu: 847488.8555956671 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 25728041.444444392,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 25725271.407407243 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 3142103910.000003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3141809260.999992 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "9356e8133b996ee5ed46425c674b1a3d7cbcec1b",
          "message": "Make the ClauseWatchedLiteralMap a vector",
          "timestamp": "2026-10-25T01:24:22+02:00",
          "tree_id": "52a5d13d0d4517fad1b8beba47c0253091ede80c",
          "url": "https://github.com/marcluque/YASER/commit/9356e8133b996ee5ed46425c674b1a3d7cbcec1b"
        },
        "date": 1792884528438,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 4205.171553723005,
            "unit": "ns/iter",
            "extra": "iterations: 163459\ncpu: 4205.053499654348 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 847237.6686747026,
            "unit": "ns/iter",
            "extra": "iterations: 830\ncpu: 847095.542168675 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 1094514438.0000045,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1094090621.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 441354.63750786544,
            "unit": "ns/iter",
            "extra": "iterations: 1589\ncpu: 441314.12964128365 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 844922.6943441627,
            "unit": "ns/iter",
            "extra": "iterations: 831\ncpu: 844712.7737665467 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 199781943.75000414,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 199752136.50000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 94924696.71428694,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 94920491.00000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 99759359478.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 99749495284 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 1164917223.9999642,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1164341436.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 25004142.14285789,
            "unit": "ns/iter",
            "extra": "iterations: 28\ncpu: 24993000.92857126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 2228945267.0000286,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2228318907.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 2602250440.0000343,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2601663325.9999933 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 285219878.0000208,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 285197631.4999973 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 6935441412.999978,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6934589137.999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 239316121.66666126,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 239235779.33333227 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 9232687910.000038,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 9230716737.999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 13372677483.00002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 13368431670.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 3414435956.000034,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3413790028.0000224 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 4251655300.999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4247151325.999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 7680062.455555496,
            "unit": "ns/iter",
            "extra": "iterations: 90\ncpu: 7679597.077777897 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 8156510.68674686,
            "unit": "ns/iter",
            "extra": "iterations: 83\ncpu: 8153423.638554247 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 24332193.724137202,
            "unit": "ns/iter",
            "extra": "iterations: 29\ncpu: 24324265.965517573 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 77757082.22222495,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 77714846.55555443 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 63190.06774428069,
            "unit": "ns/iter",
            "extra": "iterations: 11012\ncpu: 63179.966581909604 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 215784.69836368912,
            "unit": "ns/iter",
            "extra": "iterations: 3239\ncpu: 215769.49459709896 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1818603.4155844157,
            "unit": "ns/iter",
            "extra": "iterations: 385\ncpu: 1818570.7350649072 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1712446.8850855895,
            "unit": "ns/iter",
            "extra": "iterations: 409\ncpu: 1712340.06845966 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 18151161.368420713,
            "unit": "ns/iter",
            "extra": "iterations: 38\ncpu: 18143844.36842132 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1998888786.9999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1998303281.9999948 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3362958192.0000076,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3362437566.000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 7775.260336551708,
            "unit": "ns/iter",
            "extra": "iterations: 90625\ncpu: 7774.8634041378455 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 9920.51631148919,
            "unit": "ns/iter",
            "extra": "iterations: 70012\ncpu: 9919.65118836746 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 16204.341075737611,
            "unit": "ns/iter",
            "extra": "iterations: 43096\ncpu: 16200.79431965892 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 54969.41828991747,
            "unit": "ns/iter",
            "extra": "iterations: 12783\ncpu: 54955.5535476804 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 814654.6220930014,
            "unit": "ns/iter",
            "extra": "iterations: 860\ncpu: 814570.5906976771 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 24887271.07142706,
            "unit": "ns/iter",
            "extra": "iterations: 28\ncpu: 24884538.821427982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2811532757.9999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2811298665.0000095 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "957c16e9398738c8d542682a61cf1f2b7fe26355",
          "message": "Fix benchmark crashes",
          "timestamp": "2026-10-25T21:26:19+01:00",
          "tree_id": "f4e758be673865191b584b23fa14238456bc6ac0",
          "url": "https://github.com/marcluque/YASER/commit/957c16e9398738c8d542682a61cf1f2b7fe26355"
        },
        "date": 1792960161293,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 5440.97594101373,
            "unit": "ns/iter",
            "extra": "iterations: 133048\ncpu: 5440.831008357886 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 357077.2065272786,
            "unit": "ns/iter",
            "extra": "iterations: 1961\ncpu: 357068.4207037227 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 438097365.0000044,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 437990136.00000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 184518.4198388385,
            "unit": "ns/iter",
            "extra": "iterations: 3599\ncpu: 184460.32147818824 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 513486.80000000965,
            "unit": "ns/iter",
            "extra": "iterations: 1000\ncpu: 513111.66400000016 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 129998208.40000212,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 129985165.79999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 61477806.45454242,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 61467483.72727276 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 57133624041.000015,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 57125308790.00001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 284949502.49998397,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 284926721.00000507 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 9607125.109589374,
            "unit": "ns/iter",
            "extra": "iterations: 73\ncpu: 9606171.410958974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1039919393.9999804,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1039809859.0000018 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1207256372.0000176,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1207105380.0000017 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 111831553.83332632,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 111809440.83333343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 3036240217.999989,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3035981337.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 93307214.24999666,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 93290819.87500131 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 4232991272.999982,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4232714457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 6053875964.000042,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6052553016.000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1522268668.000038,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1522099765.9999967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 1957302417.9999833,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1957171649.0000029 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3814071.9786094893,
            "unit": "ns/iter",
            "extra": "iterations: 187\ncpu: 3812624.9732619743 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 4014777.2528088903,
            "unit": "ns/iter",
            "extra": "iterations: 178\ncpu: 4013930.494382059 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 11583714.435483862,
            "unit": "ns/iter",
            "extra": "iterations: 62\ncpu: 11563029.741935333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 30623023.521738816,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30613496.913043324 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 35620.88398241769,
            "unit": "ns/iter",
            "extra": "iterations: 19566\ncpu: 35615.53143207616 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 97377.38481930713,
            "unit": "ns/iter",
            "extra": "iterations: 7167\ncpu: 97370.69038649382 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 812747.6972157687,
            "unit": "ns/iter",
            "extra": "iterations: 862\ncpu: 812701.4709976919 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 793991.4136363898,
            "unit": "ns/iter",
            "extra": "iterations: 880\ncpu: 793961.271590908 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 7963855.70114954,
            "unit": "ns/iter",
            "extra": "iterations: 87\ncpu: 7962536.91954026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1116569009.9999778,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1116464451.000013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 1685962093.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1685812937.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 10977.017244634344,
            "unit": "ns/iter",
            "extra": "iterations: 63556\ncpu: 10973.153518157242 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 11918.570198031168,
            "unit": "ns/iter",
            "extra": "iterations: 58627\ncpu: 11917.79229706427 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 14405.557633507437,
            "unit": "ns/iter",
            "extra": "iterations: 47750\ncpu: 14396.934073298236 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 33440.00332921099,
            "unit": "ns/iter",
            "extra": "iterations: 21026\ncpu: 33438.80609721263 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 488503.79035636154,
            "unit": "ns/iter",
            "extra": "iterations: 1431\ncpu: 488474.46401118964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 16315648.837210014,
            "unit": "ns/iter",
            "extra": "iterations: 43\ncpu: 16314558.697674494 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 1658909762.999997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1658824856.999999 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "570c095a24cf97660b619185eb618275149ea540",
          "message": "Fix verification of next_variable heap size after parsing",
          "timestamp": "2026-10-25T21:32:51+01:00",
          "tree_id": "8366ab6c47c3d9b7a39c05f9558a046263366f10",
          "url": "https://github.com/marcluque/YASER/commit/570c095a24cf97660b619185eb618275149ea540"
        },
        "date": 1792960599805,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7469.1705913875885,
            "unit": "ns/iter",
            "extra": "iterations: 98903\ncpu: 7468.634288140907 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 666148.3016032123,
            "unit": "ns/iter",
            "extra": "iterations: 998\ncpu: 666068.0611222443 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 632887374.9999957,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 632868434.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 371742.3103632495,
            "unit": "ns/iter",
            "extra": "iterations: 1872\ncpu: 371596.93482905976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 730897.3880753226,
            "unit": "ns/iter",
            "extra": "iterations: 956\ncpu: 730820.1788702927 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 175139629.25000116,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 175115960.2500001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 81706154.88888839,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 81671400.1111111 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 87826212190,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 87812710329 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 452954843.00000054,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 452714819.00000054 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 14804200.808510631,
            "unit": "ns/iter",
            "extra": "iterations: 47\ncpu: 14735627.638297928 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 1705538856.9999933,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1700282555.0000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1921499650.0000155,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1921328452.0000117 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 161128335.5000026,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 161099184.24999848 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 5396176751.000013,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5395524805.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 136704444.99999803,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 136688888.59999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 8251638963.000005,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 8250394077.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 12451364208.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12448499399 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2748331620.999977,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2747948258.9999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3457768285.999975,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3457267264.0000234 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 6932651.376237489,
            "unit": "ns/iter",
            "extra": "iterations: 101\ncpu: 6932024.415841669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 7447465.717391164,
            "unit": "ns/iter",
            "extra": "iterations: 92\ncpu: 7446395.35869573 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 19838515.600000456,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 19832476.742857352 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 46518048.93333444,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 46384657.59999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 61646.19998238093,
            "unit": "ns/iter",
            "extra": "iterations: 11351\ncpu: 61622.120694212004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 192285.4520208942,
            "unit": "ns/iter",
            "extra": "iterations: 3637\ncpu: 192266.0888094561 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1645674.2992874288,
            "unit": "ns/iter",
            "extra": "iterations: 421\ncpu: 1645355.308788594 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1478638.03917526,
            "unit": "ns/iter",
            "extra": "iterations: 485\ncpu: 1478440.0350515742 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 13674601.547169575,
            "unit": "ns/iter",
            "extra": "iterations: 53\ncpu: 13671469.773585094 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 1827496528.0000117,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1827345299.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2821864459.000011,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2821496316.9999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14427.62724249807,
            "unit": "ns/iter",
            "extra": "iterations: 48718\ncpu: 14415.976497393003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 16065.225576452603,
            "unit": "ns/iter",
            "extra": "iterations: 43759\ncpu: 16063.094129207937 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 22419.71478761817,
            "unit": "ns/iter",
            "extra": "iterations: 31594\ncpu: 22417.68500348166 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 61826.26126046112,
            "unit": "ns/iter",
            "extra": "iterations: 11234\ncpu: 61816.85534983302 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 707997.7424242279,
            "unit": "ns/iter",
            "extra": "iterations: 990\ncpu: 707937.5393939498 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 21601044.424242545,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 21597826.242424216 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 2335038060.0000167,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2334750735 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "d4421862c7b8700858ae35c350cc7084f413d8b2",
          "message": "Improve watched literals performance",
          "timestamp": "2026-10-25T22:22:55+01:00",
          "tree_id": "7fd1e054da49b0135749552b349ccf5bd7b9e425",
          "url": "https://github.com/marcluque/YASER/commit/d4421862c7b8700858ae35c350cc7084f413d8b2"
        },
        "date": 1792963523353,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 6477.26197360144,
            "unit": "ns/iter",
            "extra": "iterations: 103415\ncpu: 6476.917613499008 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 518816.22953217156,
            "unit": "ns/iter",
            "extra": "iterations: 1368\ncpu: 518752.39400584786 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 427568680.9999968,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 427541310.00000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 152748.75636284615,
            "unit": "ns/iter",
            "extra": "iterations: 4597\ncpu: 152741.98847074178 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 514298.9690949064,
            "unit": "ns/iter",
            "extra": "iterations: 1359\ncpu: 514143.888888889 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 33456763.33333358,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33443097.285714287 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 26149174.518518813,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 26141729.111111112 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 12419158306.000013,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 12418338035.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 600426617.0000107,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 600416746.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 10156912.608695364,
            "unit": "ns/iter",
            "extra": "iterations: 69\ncpu: 10156076.420289889 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 673048577.9999924,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 672910114.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 1230901648.0000138,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1230692826.9999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 115645356.66666605,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 115629083.66666669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 1641829405.9999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1641747131.0000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 91431339.99999975,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 91360652.6249997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1026579467.0000048,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1025559934.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 5480787404.000011,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5480440271.999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2243944072.0000052,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2243603377.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 18072649366.000008,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 18069864105.999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3694982.3386243028,
            "unit": "ns/iter",
            "extra": "iterations: 189\ncpu: 3694511.9312169407 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 4071529.03468199,
            "unit": "ns/iter",
            "extra": "iterations: 173\ncpu: 4070933.236994221 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 11674920.491525311,
            "unit": "ns/iter",
            "extra": "iterations: 59\ncpu: 11673290.016949136 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 31137973.478260633,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 31131602.347826045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 46417.333244681744,
            "unit": "ns/iter",
            "extra": "iterations: 15040\ncpu: 46412.67712765978 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 127042.81034797012,
            "unit": "ns/iter",
            "extra": "iterations: 5489\ncpu: 126985.3117143377 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1292606.8000000315,
            "unit": "ns/iter",
            "extra": "iterations: 540\ncpu: 1292310.5740740832 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1002201.1294963965,
            "unit": "ns/iter",
            "extra": "iterations: 695\ncpu: 1002126.4964028713 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 9143329.657894801,
            "unit": "ns/iter",
            "extra": "iterations: 76\ncpu: 9142134.749999972 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 290840396.5000019,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 290844533.49999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 6256593438.0000105,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 6255838162.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 12955.994772300788,
            "unit": "ns/iter",
            "extra": "iterations: 54326\ncpu: 12950.797076906174 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 14223.521744387397,
            "unit": "ns/iter",
            "extra": "iterations: 49622\ncpu: 14213.611906009372 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 18139.74458073022,
            "unit": "ns/iter",
            "extra": "iterations: 38889\ncpu: 18138.910514541163 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 40175.063088945404,
            "unit": "ns/iter",
            "extra": "iterations: 17404\ncpu: 40175.91513445185 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 495503.78642149625,
            "unit": "ns/iter",
            "extra": "iterations: 1414\ncpu: 495454.0891089064 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 15263770.869565194,
            "unit": "ns/iter",
            "extra": "iterations: 46\ncpu: 15263747.956521828 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 952700042.0000036,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 952634473.0000033 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "2984c1244b720edfcc620042e751be2e73e14430",
          "message": "Fix VSIDS",
          "timestamp": "2026-10-25T23:51:55+01:00",
          "tree_id": "9472c9c7f510c21e7b1149cbe81912da9e33c5ac",
          "url": "https://github.com/marcluque/YASER/commit/2984c1244b720edfcc620042e751be2e73e14430"
        },
        "date": 1792969010303,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 6591.734635331581,
            "unit": "ns/iter",
            "extra": "iterations: 107015\ncpu: 6590.801420361633 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 516551.06833211513,
            "unit": "ns/iter",
            "extra": "iterations: 1361\ncpu: 516511.21454812645 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 446473466.4999952,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 446351998.5000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 141582.1917529957,
            "unit": "ns/iter",
            "extra": "iterations: 4923\ncpu: 141521.76782449734 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 187925.141855448,
            "unit": "ns/iter",
            "extra": "iterations: 3708\ncpu: 187834.56202804763 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 24631870.678570677,
            "unit": "ns/iter",
            "extra": "iterations: 28\ncpu: 24625313.750000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 11060129.206349133,
            "unit": "ns/iter",
            "extra": "iterations: 63\ncpu: 11058774.619047616 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 3200578984.999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3200254707.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 420732427.49999905,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 420676085.50000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 10685359.03076902,
            "unit": "ns/iter",
            "extra": "iterations: 65\ncpu: 10683464.600000018 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 606492809.0000024,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 606395811.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 499279644.4999925,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 498771926.99999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 120595486.00000387,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 120559869.49999978 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 807874965.0000248,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 807812101.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 93485886.8749977,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 93455979.24999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 2244900893.999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2243673485.9999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 2179114957.999985,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2178791526.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1316143992.9999971,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1315945303.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2720415042.0000134,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2718744722.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3808500.924324292,
            "unit": "ns/iter",
            "extra": "iterations: 185\ncpu: 3807697.572972974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 3302273.948598146,
            "unit": "ns/iter",
            "extra": "iterations: 214\ncpu: 3301900.1542056063 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 9494673.397260575,
            "unit": "ns/iter",
            "extra": "iterations: 73\ncpu: 9491428.83561644 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 31704725.59090921,
            "unit": "ns/iter",
            "extra": "iterations: 22\ncpu: 31696414.000000026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 46422.43151274417,
            "unit": "ns/iter",
            "extra": "iterations: 15105\ncpu: 46412.92452830183 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 132018.06573295768,
            "unit": "ns/iter",
            "extra": "iterations: 5355\ncpu: 132009.60504201654 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1319354.5232774212,
            "unit": "ns/iter",
            "extra": "iterations: 537\ncpu: 1319193.6797020514 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1056782.572713667,
            "unit": "ns/iter",
            "extra": "iterations: 667\ncpu: 1056665.5832084022 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 6307621.861111294,
            "unit": "ns/iter",
            "extra": "iterations: 108\ncpu: 6306510.2777777985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 109902536.42857185,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 109796740.00000016 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 3965167383.999983,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3964700083.000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 13020.782417541377,
            "unit": "ns/iter",
            "extra": "iterations: 53906\ncpu: 13019.907987979148 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 14181.434568651212,
            "unit": "ns/iter",
            "extra": "iterations: 49380\ncpu: 14179.93568246256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 18325.89536281857,
            "unit": "ns/iter",
            "extra": "iterations: 38256\ncpu: 18320.858950229856 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 44443.946479588194,
            "unit": "ns/iter",
            "extra": "iterations: 15751\ncpu: 44438.918544854474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 402744.8245714303,
            "unit": "ns/iter",
            "extra": "iterations: 1750\ncpu: 402701.3039999961 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 14889571.04255282,
            "unit": "ns/iter",
            "extra": "iterations: 47\ncpu: 14886609.574468121 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 1032477495.0000232,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1032392299.0000014 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "9ad4f12c0dfa4b0ba042991526b2d612cdf260c4",
          "message": "Fix VSIDS again",
          "timestamp": "2026-10-26T02:20:41+01:00",
          "tree_id": "5ff18ffe67b3f9e152d379fb84ce23053b239322",
          "url": "https://github.com/marcluque/YASER/commit/9ad4f12c0dfa4b0ba042991526b2d612cdf260c4"
        },
        "date": 1792977815292,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7260.032278916154,
            "unit": "ns/iter",
            "extra": "iterations: 97463\ncpu: 7258.797287175647 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 672602.1665034452,
            "unit": "ns/iter",
            "extra": "iterations: 1021\ncpu: 672525.6523016648 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 625809205.9999853,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 625035898.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 288720.8881987622,
            "unit": "ns/iter",
            "extra": "iterations: 2415\ncpu: 288613.8993788821 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 401474.4030963275,
            "unit": "ns/iter",
            "extra": "iterations: 1744\ncpu: 401341.4042431196 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 29438098.37500074,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29425407.833333325 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 13092148.907407224,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 13090091.51851852 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 3780123298.999996,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3779632399.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 632383920.0000236,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 632303088.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 14173458.163265785,
            "unit": "ns/iter",
            "extra": "iterations: 49\ncpu: 14172249.959183661 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 899784820.9999973,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 899763309.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 710359994.9999762,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 710094971.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 168286346.99999866,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 168245449.75000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 1215241570.0000176,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1214996531.0000007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 128535371.99999893,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 128500448.99999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 3553976258.999995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3552577513.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 3349742219.0000067,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3349500961.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2069829112.9999974,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2069540839.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 4007146188.000007,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4002659341.9999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 5272469.406249814,
            "unit": "ns/iter",
            "extra": "iterations: 128\ncpu: 5271694.718749997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 4638606.447368314,
            "unit": "ns/iter",
            "extra": "iterations: 152\ncpu: 4637470.427631577 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 13400282.076923111,
            "unit": "ns/iter",
            "extra": "iterations: 52\ncpu: 13399043.749999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 43303745.93750008,
            "unit": "ns/iter",
            "extra": "iterations: 16\ncpu: 43288776.50000029 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 58823.1118476252,
            "unit": "ns/iter",
            "extra": "iterations: 11918\ncpu: 58818.61973485525 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 178172.24492385873,
            "unit": "ns/iter",
            "extra": "iterations: 3940\ncpu: 178147.81091370457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1628180.3543689146,
            "unit": "ns/iter",
            "extra": "iterations: 412\ncpu: 1627956.1456310735 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1322271.9136960509,
            "unit": "ns/iter",
            "extra": "iterations: 533\ncpu: 1322148.4033771004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 7884151.662921432,
            "unit": "ns/iter",
            "extra": "iterations: 89\ncpu: 7880380.235955051 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 159315407.99999765,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 159305438.24999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2937008093.9999924,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2936660388.9999967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 14536.231452031921,
            "unit": "ns/iter",
            "extra": "iterations: 48105\ncpu: 14534.695603367642 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 16060.9605062586,
            "unit": "ns/iter",
            "extra": "iterations: 43298\ncpu: 16058.819183334059 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 21193.626277010684,
            "unit": "ns/iter",
            "extra": "iterations: 32302\ncpu: 21191.64599715199 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 56364.634219003136,
            "unit": "ns/iter",
            "extra": "iterations: 12420\ncpu: 56358.01940418679 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 505803.6202165777,
            "unit": "ns/iter",
            "extra": "iterations: 1385\ncpu: 505739.8787003578 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 17697418.58974309,
            "unit": "ns/iter",
            "extra": "iterations: 39\ncpu: 17696672.025640883 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 1231922605.9999552,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1231860439.9999983 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "6c7489520079f0ac7695094cffb0946ec2624329",
          "message": "Avoid big allocations",
          "timestamp": "2026-11-28T19:02:16+01:00",
          "tree_id": "f3c06cad7d5cc7ec140342e71c607691420f6f24",
          "url": "https://github.com/marcluque/YASER/commit/6c7489520079f0ac7695094cffb0946ec2624329"
        },
        "date": 1795889058767,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 6310.26413563246,
            "unit": "ns/iter",
            "extra": "iterations: 103515\ncpu: 6306.750451625368 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 544377.9413109759,
            "unit": "ns/iter",
            "extra": "iterations: 1312\ncpu: 544167.9207317072 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 65434828.70000048,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 65431838.30000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 279772.1194690293,
            "unit": "ns/iter",
            "extra": "iterations: 2486\ncpu: 279751.4887369267 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 392339.1472564409,
            "unit": "ns/iter",
            "extra": "iterations: 1786\ncpu: 392330.3992161256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 29093729.79166669,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29091908.208333332 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 12995297.96296297,
            "unit": "ns/iter",
            "extra": "iterations: 54\ncpu: 12994642.685185201 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 2329641946.0000095,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2329365000 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 441875625.49999624,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 441847620.49999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 2991705.0384615595,
            "unit": "ns/iter",
            "extra": "iterations: 234\ncpu: 2991472.2735042716 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 516117397.00000215,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 516080578.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 183816473.24999762,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 183812554.2500002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 32344149.190476082,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 32342133.666666683 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 652326500.9999903,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 652295892.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 7286939.937499959,
            "unit": "ns/iter",
            "extra": "iterations: 96\ncpu: 7286528.291666649 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 2916561083.9999943,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2916389015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 2733350712.999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2733212628.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1475701084.0000079,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1475585535.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3408005414.0000014,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3407682018.000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 4604706.940789445,
            "unit": "ns/iter",
            "extra": "iterations: 152\ncpu: 4604307.315789454 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 3746625.3903743257,
            "unit": "ns/iter",
            "extra": "iterations: 187\ncpu: 3746269.005347605 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 9438943.216216259,
            "unit": "ns/iter",
            "extra": "iterations: 74\ncpu: 9438309.945945969 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 7143656.336734761,
            "unit": "ns/iter",
            "extra": "iterations: 98\ncpu: 7143209.3673469275 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 55201.55138572664,
            "unit": "ns/iter",
            "extra": "iterations: 12737\ncpu: 55198.99426866624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 162753.7497685187,
            "unit": "ns/iter",
            "extra": "iterations: 4320\ncpu: 162737.83842592625 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1406481.244488962,
            "unit": "ns/iter",
            "extra": "iterations: 499\ncpu: 1406318.8857715423 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1189121.859560062,
            "unit": "ns/iter",
            "extra": "iterations: 591\ncpu: 1189025.6463621026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 3222265.651376192,
            "unit": "ns/iter",
            "extra": "iterations: 218\ncpu: 3221926.4449541224 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 107250399.83333318,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 107242996.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2711069754.999997,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2710842243.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 13298.896676713304,
            "unit": "ns/iter",
            "extra": "iterations: 50763\ncpu: 13297.847113054888 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 14228.006481669136,
            "unit": "ns/iter",
            "extra": "iterations: 49370\ncpu: 14226.776503949714 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 18548.467306268987,
            "unit": "ns/iter",
            "extra": "iterations: 37836\ncpu: 18546.02703774182 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 46385.561343204754,
            "unit": "ns/iter",
            "extra": "iterations: 15128\ncpu: 46380.241538868366 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 495781.8343949014,
            "unit": "ns/iter",
            "extra": "iterations: 1413\ncpu: 495756.9186128826 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 14704985.937499987,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14703946.750000084 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 933488517.0000007,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 933413783.000006 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "09445bfa8e79549d21e9be9ef9586c8d971ab259",
          "message": "Fix VSIDS one more time and fuse the next variable heap with the variable activity vector",
          "timestamp": "2026-12-06T21:04:07+01:00",
          "tree_id": "972b7b8dc0be4ffb2572d1db67086d5550b523c6",
          "url": "https://github.com/marcluque/YASER/commit/09445bfa8e79549d21e9be9ef9586c8d971ab259"
        },
        "date": 1796587554907,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 7120.760459576884,
            "unit": "ns/iter",
            "extra": "iterations: 107055\ncpu: 7115.68445191724 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 519452.1184115452,
            "unit": "ns/iter",
            "extra": "iterations: 1385\ncpu: 519225.84693140787 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 64882729.80000005,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 64879595.600000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 241410.2878840206,
            "unit": "ns/iter",
            "extra": "iterations: 2897\ncpu: 241406.75526406616 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 269494.44375963224,
            "unit": "ns/iter",
            "extra": "iterations: 2596\ncpu: 269482.3701848999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 5365994.4656488905,
            "unit": "ns/iter",
            "extra": "iterations: 131\ncpu: 5364510.557251911 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 4125284.064705885,
            "unit": "ns/iter",
            "extra": "iterations: 170\ncpu: 4123949.4941176483 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 127297864.6666658,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 127231236.83333333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 183155629.49999985,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 183101085.24999967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 3077004.820175495,
            "unit": "ns/iter",
            "extra": "iterations: 228\ncpu: 3076227.4605263136 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 251014510.66666412,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 250986403.00000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 607021719.0000023,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 606990877.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 27618467.730768804,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 27616929.38461537 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 2154665786.0000095,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2153440139.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 7138465.295918369,
            "unit": "ns/iter",
            "extra": "iterations: 98\ncpu: 7138126.999999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1411329223.9999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1411023874.9999979 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 788839155.9999945,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 788677815.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 756007135.0000044,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 756004249.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3837321921.0000114,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3836835653.999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 5178826.081481492,
            "unit": "ns/iter",
            "extra": "iterations: 135\ncpu: 5178097.592592591 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 7534432.989247318,
            "unit": "ns/iter",
            "extra": "iterations: 93\ncpu: 7533410.494623638 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 12335782.10526338,
            "unit": "ns/iter",
            "extra": "iterations: 57\ncpu: 12334379.982456155 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 15130355.347826112,
            "unit": "ns/iter",
            "extra": "iterations: 46\ncpu: 15129702.978260903 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 53075.28643977947,
            "unit": "ns/iter",
            "extra": "iterations: 13193\ncpu: 53074.221405290875 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 161673.93785178298,
            "unit": "ns/iter",
            "extra": "iterations: 4264\ncpu: 161661.20872420317 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1163853.1274834438,
            "unit": "ns/iter",
            "extra": "iterations: 604\ncpu: 1163751.1241721865 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1180814.1243697354,
            "unit": "ns/iter",
            "extra": "iterations: 595\ncpu: 1180771.539495803 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 4899858.174825225,
            "unit": "ns/iter",
            "extra": "iterations: 143\ncpu: 4899647.594405587 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 246397166.99999782,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 246385446.6666658 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 2931833410.9999995,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2931699136.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 13566.349080300017,
            "unit": "ns/iter",
            "extra": "iterations: 51756\ncpu: 13565.637800448243 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 14684.017599099298,
            "unit": "ns/iter",
            "extra": "iterations: 47957\ncpu: 14683.20076318369 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 19072.043624616523,
            "unit": "ns/iter",
            "extra": "iterations: 36837\ncpu: 19071.477047533786 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 41186.2830910484,
            "unit": "ns/iter",
            "extra": "iterations: 16991\ncpu: 41183.77611676789 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 518276.67822878173,
            "unit": "ns/iter",
            "extra": "iterations: 1355\ncpu: 518257.20516605506 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 7884988.3750001285,
            "unit": "ns/iter",
            "extra": "iterations: 88\ncpu: 7884605.761363679 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 91705520.87500106,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 91702092.99999943 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "28a31351f7007af3c596feb7063184c5f65a98c8",
          "message": "Ensure that learning a clause has the literal with 2nd highest level on index 1",
          "timestamp": "2026-12-06T22:51:21+01:00",
          "tree_id": "2ed827f3f5953419fb649ad0e19cae456d58f9dc",
          "url": "https://github.com/marcluque/YASER/commit/28a31351f7007af3c596feb7063184c5f65a98c8"
        },
        "date": 1796593975701,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 5096.106159999962,
            "unit": "ns/iter",
            "extra": "iterations: 100000\ncpu: 5095.821510000001 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 289179.84091840725,
            "unit": "ns/iter",
            "extra": "iterations: 2439\ncpu: 289147.4862648627 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 46814997.133333236,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 46805713.73333334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 113019.98396138096,
            "unit": "ns/iter",
            "extra": "iterations: 6422\ncpu: 113010.27047648707 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 118525.60351009453,
            "unit": "ns/iter",
            "extra": "iterations: 5299\ncpu: 118518.42592942067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 4498674.269230699,
            "unit": "ns/iter",
            "extra": "iterations: 156\ncpu: 4498420.262820515 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 2714116.45736434,
            "unit": "ns/iter",
            "extra": "iterations: 258\ncpu: 2713862.3217054247 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 115313530.49999875,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 115285102.3333333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 147357968.00000003,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 147318062.5999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1725339.6004962786,
            "unit": "ns/iter",
            "extra": "iterations: 403\ncpu: 1725196.5682382102 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 171727227.24999902,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 171578212.75000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 67591790.69999988,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67564842.60000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 12406483.649123015,
            "unit": "ns/iter",
            "extra": "iterations: 57\ncpu: 12403039.614035113 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 402096124.99999994,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 401979207.5000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 4343751.7515527895,
            "unit": "ns/iter",
            "extra": "iterations: 161\ncpu: 4343439.552795034 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 583652635.000007,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 583446653.0000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 427560473.5000016,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 427496897.5000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1516010519.9999948,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1515420586.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 1742430532.0000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1742006478.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2324262.7152542663,
            "unit": "ns/iter",
            "extra": "iterations: 295\ncpu: 2324175.9525423767 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2686430.4477611724,
            "unit": "ns/iter",
            "extra": "iterations: 268\ncpu: 2686138.1977611976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 5246440.5648855185,
            "unit": "ns/iter",
            "extra": "iterations: 131\ncpu: 5245780.992366401 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3440773.0591132394,
            "unit": "ns/iter",
            "extra": "iterations: 203\ncpu: 3440064.931034477 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 34369.77481557578,
            "unit": "ns/iter",
            "extra": "iterations: 21418\ncpu: 34369.1282099169 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 87614.0411619283,
            "unit": "ns/iter",
            "extra": "iterations: 8090\ncpu: 87603.59344870232 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 708753.8932926888,
            "unit": "ns/iter",
            "extra": "iterations: 984\ncpu: 708702.9613821118 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 730298.480868658,
            "unit": "ns/iter",
            "extra": "iterations: 967\ncpu: 730243.4488107531 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 2128557.845454516,
            "unit": "ns/iter",
            "extra": "iterations: 330\ncpu: 2128321.439393943 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 112253670.20000193,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 112249330.20000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 362390432.9999945,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 362335907.50000036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 10475.832819917583,
            "unit": "ns/iter",
            "extra": "iterations: 67197\ncpu: 10475.42478086819 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 11223.034854784917,
            "unit": "ns/iter",
            "extra": "iterations: 62287\ncpu: 11221.766805272378 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 13623.119964586143,
            "unit": "ns/iter",
            "extra": "iterations: 51957\ncpu: 13622.628461997414 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 25429.242356313378,
            "unit": "ns/iter",
            "extra": "iterations: 27212\ncpu: 25426.429589886728 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 313197.2383829021,
            "unit": "ns/iter",
            "extra": "iterations: 2152\ncpu: 313183.4307620809 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 4712944.147650989,
            "unit": "ns/iter",
            "extra": "iterations: 149\ncpu: 4712228.738255003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 56183566.000000216,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 56180399.41666631 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "ee5528ca2aa91a008bfb705aae86f4579c5aedd9",
          "message": "Fix a bug for watched literals\n\nInstead of immediatelly deciding a unit clause, it would get enqueued\ninto the unit_clause stack, this could cause duplication of assignments.\nThis resolves the TODO where a literal in bcp came in unassigned (it was\na duplicate that got enqueued by watched literals at least twice).",
          "timestamp": "2026-12-06T23:42:24+01:00",
          "tree_id": "ff13cefc5064fbfdd6f9734cf999501ee96d0716",
          "url": "https://github.com/marcluque/YASER/commit/ee5528ca2aa91a008bfb705aae86f4579c5aedd9"
        },
        "date": 1796597074151,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 6572.015667504962,
            "unit": "ns/iter",
            "extra": "iterations: 106973\ncpu: 6572.00122460808 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 558391.036153297,
            "unit": "ns/iter",
            "extra": "iterations: 1383\ncpu: 558292.5307302965 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 71640993.42857152,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 71637453.71428569 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 210703.04875859892,
            "unit": "ns/iter",
            "extra": "iterations: 3343\ncpu: 210688.2769967095 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 256479.6759898281,
            "unit": "ns/iter",
            "extra": "iterations: 2753\ncpu: 256460.2226661823 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 8336917.869047714,
            "unit": "ns/iter",
            "extra": "iterations: 84\ncpu: 8336024.547619053 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 3673803.1099476945,
            "unit": "ns/iter",
            "extra": "iterations: 191\ncpu: 3672704.8900523568 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 78845323.77777809,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 78842921.66666669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 139291495.6000027,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 139278028.99999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 3209032.8387096864,
            "unit": "ns/iter",
            "extra": "iterations: 217\ncpu: 3209033.225806451 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 136239537.5999995,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 136189754.80000016 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 329210224.5000024,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 329086461.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 26140414.111110926,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 26132864.25925928 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 706638476.9999843,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 706570289.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 7325372.354838514,
            "unit": "ns/iter",
            "extra": "iterations: 93\ncpu: 7323816.397849474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 2143719486.9999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2143412693.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 1055128435.0000004,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1054971736.9999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 3160064281.000018,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3159558086.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 4101945732.9999795,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4099356790.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 4434212.392405105,
            "unit": "ns/iter",
            "extra": "iterations: 158\ncpu: 4434138.278480993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2779011.8134921235,
            "unit": "ns/iter",
            "extra": "iterations: 252\ncpu: 2778734.8730158717 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 4249962.254545442,
            "unit": "ns/iter",
            "extra": "iterations: 165\ncpu: 4249792.963636361 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 6451580.954128396,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6450954.155963318 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 52516.111983096875,
            "unit": "ns/iter",
            "extra": "iterations: 13252\ncpu: 52511.15076969535 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 167309.387151109,
            "unit": "ns/iter",
            "extra": "iterations: 4156\ncpu: 167295.42925890326 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1378369.6897233333,
            "unit": "ns/iter",
            "extra": "iterations: 506\ncpu: 1378211.1897233205 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 1087092.4592476634,
            "unit": "ns/iter",
            "extra": "iterations: 638\ncpu: 1086996.3808777432 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 4402610.90566045,
            "unit": "ns/iter",
            "extra": "iterations: 159\ncpu: 4402270.666666652 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 13719478.219999814,
            "unit": "ns/iter",
            "extra": "iterations: 50\ncpu: 13718780.159999967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 782782057.9999809,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 782712508.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 13557.737461984078,
            "unit": "ns/iter",
            "extra": "iterations: 51623\ncpu: 13557.125854754582 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 14716.3874349961,
            "unit": "ns/iter",
            "extra": "iterations: 47497\ncpu: 14715.129881887253 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 19721.439470863603,
            "unit": "ns/iter",
            "extra": "iterations: 35454\ncpu: 19720.491143453535 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 46553.39519957259,
            "unit": "ns/iter",
            "extra": "iterations: 14957\ncpu: 46549.567292905995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 445675.43093570595,
            "unit": "ns/iter",
            "extra": "iterations: 1571\ncpu: 445674.5754296649 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 4066866.3699421235,
            "unit": "ns/iter",
            "extra": "iterations: 173\ncpu: 4066442.658959564 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 116905955.83333637,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 116904216.50000004 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "c7bc588f906420d01731e3871389e1c484a94397",
          "message": "Only open tmp file if printing certificates is enabled",
          "timestamp": "2026-12-07T00:08:17+01:00",
          "tree_id": "db1bce6cf0f441e3f26c0b78c143a3d20ac47a19",
          "url": "https://github.com/marcluque/YASER/commit/c7bc588f906420d01731e3871389e1c484a94397"
        },
        "date": 1796598615556,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 448.9177922675026,
            "unit": "ns/iter",
            "extra": "iterations: 1537179\ncpu: 448.9035720628501 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 368336.6246719132,
            "unit": "ns/iter",
            "extra": "iterations: 1905\ncpu: 368324.6125984251 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 53323056.15384642,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53320451.23076921 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 213539.44737649267,
            "unit": "ns/iter",
            "extra": "iterations: 3259\ncpu: 213532.59895673514 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 243305.6705508465,
            "unit": "ns/iter",
            "extra": "iterations: 2832\ncpu: 243301.0473163842 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 7839675.61797778,
            "unit": "ns/iter",
            "extra": "iterations: 89\ncpu: 7839504.719101126 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 3430252.941463395,
            "unit": "ns/iter",
            "extra": "iterations: 205\ncpu: 3430143.239024388 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 73567997.59999718,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 73563201.70000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 115349590.83332789,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 115339889.83333348 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 2599406.3666665307,
            "unit": "ns/iter",
            "extra": "iterations: 270\ncpu: 2599272.188888895 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 116303232.33333683,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 116293732.3333333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 278040780.99999666,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 278020622.6666664 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 21457797.750001006,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21455931.406249963 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 600747915.9999889,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 600723680.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 6325447.275228981,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6325074.935779806 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1840708527.0000038,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1840431911.0000014 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 904973137.0000131,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 904875467.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2702580419.0000143,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2702071205.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3471940856.999993,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3471483478.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3673300.518324757,
            "unit": "ns/iter",
            "extra": "iterations: 191\ncpu: 3672960.0261780187 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2274731.961038923,
            "unit": "ns/iter",
            "extra": "iterations: 308\ncpu: 2274628.941558438 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3473401.8861385747,
            "unit": "ns/iter",
            "extra": "iterations: 202\ncpu: 3473160.3861386077 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 5238397.044444422,
            "unit": "ns/iter",
            "extra": "iterations: 135\ncpu: 5237579.340740747 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 32665.452922530447,
            "unit": "ns/iter",
            "extra": "iterations: 21454\ncpu: 32659.59965507605 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 122014.41081743213,
            "unit": "ns/iter",
            "extra": "iterations: 5713\ncpu: 121992.58655697553 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1106056.0315457666,
            "unit": "ns/iter",
            "extra": "iterations: 634\ncpu: 1105885.2791798122 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 889119.8517110099,
            "unit": "ns/iter",
            "extra": "iterations: 789\ncpu: 889032.2319391646 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 3553453.878172717,
            "unit": "ns/iter",
            "extra": "iterations: 197\ncpu: 3552935.7055837517 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 10911790.546875188,
            "unit": "ns/iter",
            "extra": "iterations: 64\ncpu: 10911045.968749978 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 641975816.0000129,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 641940772.9999946 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2509.048587785275,
            "unit": "ns/iter",
            "extra": "iterations: 278959\ncpu: 2508.927738484851 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3238.470731380105,
            "unit": "ns/iter",
            "extra": "iterations: 216153\ncpu: 3238.294055599517 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 6575.681361916317,
            "unit": "ns/iter",
            "extra": "iterations: 106497\ncpu: 6575.325821384665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 25783.942824450056,
            "unit": "ns/iter",
            "extra": "iterations: 27092\ncpu: 25782.297873911033 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 408496.0387779194,
            "unit": "ns/iter",
            "extra": "iterations: 1702\ncpu: 408471.6850763807 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 3766959.40860216,
            "unit": "ns/iter",
            "extra": "iterations: 186\ncpu: 3766722.758064485 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 111089125.50000127,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 111082210.33333384 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "3b4916eae5a651aa6a366346f72fbdf252ad486a",
          "message": "Fix drat verification",
          "timestamp": "2026-12-07T00:27:26+01:00",
          "tree_id": "15bd0c5f6e68c9a45d0909c6de2af04d342ed535",
          "url": "https://github.com/marcluque/YASER/commit/3b4916eae5a651aa6a366346f72fbdf252ad486a"
        },
        "date": 1796599761897,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 453.0707719849316,
            "unit": "ns/iter",
            "extra": "iterations: 1504861\ncpu: 453.04850348304586 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 372374.9520766693,
            "unit": "ns/iter",
            "extra": "iterations: 1878\ncpu: 372355.7342917998 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 65866548.3749985,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 65866362.62500001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 216275.6870158077,
            "unit": "ns/iter",
            "extra": "iterations: 3227\ncpu: 216262.02107220318 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 247037.08398577003,
            "unit": "ns/iter",
            "extra": "iterations: 2810\ncpu: 247026.66370106753 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 7963831.306818295,
            "unit": "ns/iter",
            "extra": "iterations: 88\ncpu: 7954372.761363631 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 3477123.379310385,
            "unit": "ns/iter",
            "extra": "iterations: 203\ncpu: 3476839.251231527 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 74405109.88888921,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 74390816.99999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 118924786.83333725,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 118913370.00000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 2630500.0563909253,
            "unit": "ns/iter",
            "extra": "iterations: 266\ncpu: 2630298.7105263127 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 120422385.83333169,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 120408602.83333318 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 287762164.4999948,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 287761244.9999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 22014259.843749605,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22012636.874999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 621289496.0000029,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 621252263.0000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 6214650.594594596,
            "unit": "ns/iter",
            "extra": "iterations: 111\ncpu: 6214420.945945942 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1857493206.9999762,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1857375588 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 921993724.0000036,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 921934009.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2726753488.999975,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2726582101.000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3518242368.000017,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3517862087.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3675401.1675392725,
            "unit": "ns/iter",
            "extra": "iterations: 191\ncpu: 3675082.8481675447 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2274995.153094386,
            "unit": "ns/iter",
            "extra": "iterations: 307\ncpu: 2274878.2964169374 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3497330.880000078,
            "unit": "ns/iter",
            "extra": "iterations: 200\ncpu: 3497139.2150000115 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 5253765.272727342,
            "unit": "ns/iter",
            "extra": "iterations: 132\ncpu: 5253324.734848492 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 33313.966802424016,
            "unit": "ns/iter",
            "extra": "iterations: 21116\ncpu: 33312.265012312935 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 122013.49632481503,
            "unit": "ns/iter",
            "extra": "iterations: 5714\ncpu: 122006.94802240089 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1106374.3443396282,
            "unit": "ns/iter",
            "extra": "iterations: 636\ncpu: 1106281.6918238974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 887779.3654822229,
            "unit": "ns/iter",
            "extra": "iterations: 788\ncpu: 887688.8185279184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 3612312.4484537207,
            "unit": "ns/iter",
            "extra": "iterations: 194\ncpu: 3612262.3453608206 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 11061483.539682586,
            "unit": "ns/iter",
            "extra": "iterations: 63\ncpu: 11060428.730158739 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 654441458.000008,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 654413721.9999975 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2596.5638030640694,
            "unit": "ns/iter",
            "extra": "iterations: 269509\ncpu: 2596.449131568885 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3335.3668369783154,
            "unit": "ns/iter",
            "extra": "iterations: 209420\ncpu: 3335.2193773278486 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 6611.933387451452,
            "unit": "ns/iter",
            "extra": "iterations: 105941\ncpu: 6611.742215006457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 25940.03303571381,
            "unit": "ns/iter",
            "extra": "iterations: 26880\ncpu: 25938.917113095205 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 413095.1361752605,
            "unit": "ns/iter",
            "extra": "iterations: 1689\ncpu: 413077.89342806593 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 3809883.494565168,
            "unit": "ns/iter",
            "extra": "iterations: 184\ncpu: 3809660.815217396 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 112357130.16666675,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 112349897.49999969 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "413d8b3cc306cb03c5fdd8446b28ff230245563e",
          "message": "Fix printing of DRAT certificates",
          "timestamp": "2026-12-07T00:39:32+01:00",
          "tree_id": "224e89c30efc1cb78a9527d29bbfabbfd48d3c3b",
          "url": "https://github.com/marcluque/YASER/commit/413d8b3cc306cb03c5fdd8446b28ff230245563e"
        },
        "date": 1796600482549,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 607.0261823561141,
            "unit": "ns/iter",
            "extra": "iterations: 1195156\ncpu: 606.7006767317406 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 401022.154857141,
            "unit": "ns/iter",
            "extra": "iterations: 1750\ncpu: 401013.5674285715 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 63320591.125000544,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 63319039.375 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 122250.07377332218,
            "unit": "ns/iter",
            "extra": "iterations: 5788\ncpu: 122241.97270214235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 133995.15843168707,
            "unit": "ns/iter",
            "extra": "iterations: 4999\ncpu: 133985.5423084617 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 6877356.901960761,
            "unit": "ns/iter",
            "extra": "iterations: 102\ncpu: 6876982.215686275 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 3049484.9608695186,
            "unit": "ns/iter",
            "extra": "iterations: 230\ncpu: 3049179.9869565195 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 63580149.2727278,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 63576173.0909091 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 91075723.25000036,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 91055176.87499997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 2421563.083044994,
            "unit": "ns/iter",
            "extra": "iterations: 289\ncpu: 2420890.024221451 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 98086407.1428564,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 98054829 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 219633421.33333206,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 219527568.6666669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 19899189.083333053,
            "unit": "ns/iter",
            "extra": "iterations: 36\ncpu: 19897045.888888866 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 458919647.5000037,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 458881949.5000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 6123754.008771847,
            "unit": "ns/iter",
            "extra": "iterations: 114\ncpu: 6122969.868421052 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1415810118.0000103,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1415674129.9999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 683790490.9999963,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 683709978.9999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 1985819554.0000026,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1985671263.9999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2662570079.0000052,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2662296292.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3109604.2222221997,
            "unit": "ns/iter",
            "extra": "iterations: 225\ncpu: 3109362.6799999974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2015242.4195402353,
            "unit": "ns/iter",
            "extra": "iterations: 348\ncpu: 2015012.091954021 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3142845.2746780887,
            "unit": "ns/iter",
            "extra": "iterations: 233\ncpu: 3142561.8841201672 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 5004870.538461456,
            "unit": "ns/iter",
            "extra": "iterations: 143\ncpu: 5004456.139860154 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 35935.564521899294,
            "unit": "ns/iter",
            "extra": "iterations: 19567\ncpu: 35931.38953339814 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 120934.04892233819,
            "unit": "ns/iter",
            "extra": "iterations: 5846\ncpu: 120922.48426274337 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 1079234.7415902284,
            "unit": "ns/iter",
            "extra": "iterations: 654\ncpu: 1079131.767584099 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 824226.2446808659,
            "unit": "ns/iter",
            "extra": "iterations: 846\ncpu: 824156.0271867614 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 3265436.1924883067,
            "unit": "ns/iter",
            "extra": "iterations: 213\ncpu: 3265229.6807511603 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 10241090.923076749,
            "unit": "ns/iter",
            "extra": "iterations: 65\ncpu: 10239687.75384619 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 489550570.5000005,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 489507188.4999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 7045.9198621327305,
            "unit": "ns/iter",
            "extra": "iterations: 99516\ncpu: 7045.381586880455 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7839.175457784553,
            "unit": "ns/iter",
            "extra": "iterations: 88688\ncpu: 7838.782067472545 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 11253.178929577265,
            "unit": "ns/iter",
            "extra": "iterations: 62125\ncpu: 11252.128901408467 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 30115.780219780194,
            "unit": "ns/iter",
            "extra": "iterations: 23205\ncpu: 30114.86003016584 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 183636.3714670245,
            "unit": "ns/iter",
            "extra": "iterations: 3715\ncpu: 183620.12382234295 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 3422260.4313725648,
            "unit": "ns/iter",
            "extra": "iterations: 204\ncpu: 3422138.372549002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 101413629.71428488,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 101405063.42857134 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "1b5d6175ec8ce36e53dbb02c0b29ed389e86bbca",
          "message": "Implement clause deletion that works on a periodic basis",
          "timestamp": "2026-12-25T19:06:56+01:00",
          "tree_id": "26a388758c7a91dd8fcff11e8a6eff623f9b39bc",
          "url": "https://github.com/marcluque/YASER/commit/1b5d6175ec8ce36e53dbb02c0b29ed389e86bbca"
        },
        "date": 1798222138788,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 639.9319822890506,
            "unit": "ns/iter",
            "extra": "iterations: 1087011\ncpu: 639.8713729667869 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 149611.1576669403,
            "unit": "ns/iter",
            "extra": "iterations: 4852\ncpu: 149578.04575432814 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 27619879.66666683,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 27617765.125 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 250114.798289381,
            "unit": "ns/iter",
            "extra": "iterations: 2806\ncpu: 250094.72701354238 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 287065.50576605886,
            "unit": "ns/iter",
            "extra": "iterations: 2428\ncpu: 287052.8764415156 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 9791042.700000016,
            "unit": "ns/iter",
            "extra": "iterations: 70\ncpu: 9788134.82857143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 4181293.3293413096,
            "unit": "ns/iter",
            "extra": "iterations: 167\ncpu: 4180150.718562872 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 62894146.18181866,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 62867510.181818195 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 131531489.40000108,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 131524788.80000019 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 2193400.4075234802,
            "unit": "ns/iter",
            "extra": "iterations: 319\ncpu: 2193291.210031348 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 130126321.39999881,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 130118322.40000026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 306835321.99999774,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 306691891.0000007 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 21985885.81250016,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 21981260.96874997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 666347387.9999913,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 666171518.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3699362.984042545,
            "unit": "ns/iter",
            "extra": "iterations: 188\ncpu: 3697941.345744682 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 1506868698.0000052,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1506575763.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 971297661.9999977,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 970982061.0000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 3645344178.9999914,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3644460479.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2300815397.9999976,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2300712341.999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 4012236.5819209116,
            "unit": "ns/iter",
            "extra": "iterations: 177\ncpu: 4012156.909604518 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2210081.678233424,
            "unit": "ns/iter",
            "extra": "iterations: 317\ncpu: 2210019.227129345 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3386992.9420290138,
            "unit": "ns/iter",
            "extra": "iterations: 207\ncpu: 3386867.2222222146 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 4438839.094339588,
            "unit": "ns/iter",
            "extra": "iterations: 159\ncpu: 4438749.9496855205 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18246.45978277987,
            "unit": "ns/iter",
            "extra": "iterations: 38118\ncpu: 18246.08602235165 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 72335.4703097674,
            "unit": "ns/iter",
            "extra": "iterations: 9717\ncpu: 72332.86600802733 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 855719.5804877923,
            "unit": "ns/iter",
            "extra": "iterations: 820\ncpu: 855674.971951216 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 713384.4714867717,
            "unit": "ns/iter",
            "extra": "iterations: 982\ncpu: 713353.7443991853 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 3309647.7169811176,
            "unit": "ns/iter",
            "extra": "iterations: 212\ncpu: 3309592.7688679215 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 9466656.581081051,
            "unit": "ns/iter",
            "extra": "iterations: 74\ncpu: 9466157.635135159 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 802085596.0000119,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 802051646.9999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 3588.7104872396612,
            "unit": "ns/iter",
            "extra": "iterations: 194627\ncpu: 3588.616122120783 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 4333.303390492235,
            "unit": "ns/iter",
            "extra": "iterations: 161363\ncpu: 4333.277139121133 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 7391.010088325633,
            "unit": "ns/iter",
            "extra": "iterations: 94763\ncpu: 7390.793621983256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 26328.2663813342,
            "unit": "ns/iter",
            "extra": "iterations: 26402\ncpu: 26327.97235057952 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 470333.07769592386,
            "unit": "ns/iter",
            "extra": "iterations: 1493\ncpu: 470304.3563295339 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 4662138.093333397,
            "unit": "ns/iter",
            "extra": "iterations: 150\ncpu: 4661952.126666668 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 115972486.33332907,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 115966866.16666692 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "48939bf403ee84d37ac9ffe0e602a82cadde4777",
          "message": "Enforce invariant of keeping watched literals at positions 0 and 1 in clause",
          "timestamp": "2026-12-25T20:12:28+01:00",
          "tree_id": "665122360bef7ce1254139ed01c8f7fceb0fd2f8",
          "url": "https://github.com/marcluque/YASER/commit/48939bf403ee84d37ac9ffe0e602a82cadde4777"
        },
        "date": 1798226319348,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 714.8371575456697,
            "unit": "ns/iter",
            "extra": "iterations: 1014588\ncpu: 714.5868569310893 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 161525.6057626412,
            "unit": "ns/iter",
            "extra": "iterations: 4373\ncpu: 161460.55248113422 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 26500570.11999706,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 26498266.600000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 130293.93955324241,
            "unit": "ns/iter",
            "extra": "iterations: 5327\ncpu: 130286.52768913086 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 110604.89919800105,
            "unit": "ns/iter",
            "extra": "iterations: 6359\ncpu: 110590.59805000779 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2626441.985018508,
            "unit": "ns/iter",
            "extra": "iterations: 267\ncpu: 2626192.4569288385 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 2044481.331394795,
            "unit": "ns/iter",
            "extra": "iterations: 344\ncpu: 2044242.7180232555 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 26277451.925925225,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 26274600.888888877 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 172157587.74995038,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 172137398.75000012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1952182.8384405735,
            "unit": "ns/iter",
            "extra": "iterations: 359\ncpu: 1951997.3175487474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 233402488.666646,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 233368881.33333328 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 214545522.66663995,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 214513940.6666665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 23622297.17240992,
            "unit": "ns/iter",
            "extra": "iterations: 29\ncpu: 23617906.344827622 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 1084354441.999949,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1084274663.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3655173.6919198614,
            "unit": "ns/iter",
            "extra": "iterations: 198\ncpu: 3654627.050505052 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 193798146.9999954,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 193779613.00000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 1614048517.9998906,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1613889709.9999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 5122508237.999909,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 5121938122.000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 4667347613.999937,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4666873473.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3592735.6871793447,
            "unit": "ns/iter",
            "extra": "iterations: 195\ncpu: 3592537.1128205196 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 3802324.2216216177,
            "unit": "ns/iter",
            "extra": "iterations: 185\ncpu: 3802047.486486477 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 5575178.492063421,
            "unit": "ns/iter",
            "extra": "iterations: 126\ncpu: 5574857.603174599 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 4965972.402878702,
            "unit": "ns/iter",
            "extra": "iterations: 139\ncpu: 4965405.618705023 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 23539.188047188654,
            "unit": "ns/iter",
            "extra": "iterations: 29583\ncpu: 23538.088361559036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 72176.17705471857,
            "unit": "ns/iter",
            "extra": "iterations: 9466\ncpu: 72169.98573843211 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 730372.5807127769,
            "unit": "ns/iter",
            "extra": "iterations: 954\ncpu: 730338.9874213821 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 557368.087509946,
            "unit": "ns/iter",
            "extra": "iterations: 1257\ncpu: 557305.1256961029 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1786725.85786841,
            "unit": "ns/iter",
            "extra": "iterations: 394\ncpu: 1786542.3426395964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 8028933.705881013,
            "unit": "ns/iter",
            "extra": "iterations: 85\ncpu: 8028490.870588247 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 1306481166.0001397,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1306361226.9999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 8001.65121931866,
            "unit": "ns/iter",
            "extra": "iterations: 87631\ncpu: 8001.172838379058 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 8788.269702253358,
            "unit": "ns/iter",
            "extra": "iterations: 77986\ncpu: 8787.415741286915 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 11974.155185090605,
            "unit": "ns/iter",
            "extra": "iterations: 58485\ncpu: 11973.293340172686 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 30416.35055908329,
            "unit": "ns/iter",
            "extra": "iterations: 23163\ncpu: 30413.85096921824 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 265654.3013282563,
            "unit": "ns/iter",
            "extra": "iterations: 2635\ncpu: 265639.4633776103 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 3401472.291262481,
            "unit": "ns/iter",
            "extra": "iterations: 206\ncpu: 3401030.7912621507 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 22788344.935480062,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22786930.7096775 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "15076e0bf97ac8dc2160072bcbf5a62c397140b4",
          "message": "Fix debug build and drop m_clause_watched_literals_map",
          "timestamp": "2026-12-25T20:33:49+01:00",
          "tree_id": "de5a06441b7235daa177ffbab7a5e06b16c08f3c",
          "url": "https://github.com/marcluque/YASER/commit/15076e0bf97ac8dc2160072bcbf5a62c397140b4"
        },
        "date": 1798227341157,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 608.8160237093067,
            "unit": "ns/iter",
            "extra": "iterations: 1204590\ncpu: 608.6909047891813 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 122075.76181342658,
            "unit": "ns/iter",
            "extra": "iterations: 5735\ncpu: 122045.54333042722 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 20942557.4333333,
            "unit": "ns/iter",
            "extra": "iterations: 30\ncpu: 20941942.500000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 86329.23258922533,
            "unit": "ns/iter",
            "extra": "iterations: 7481\ncpu: 86323.30784654457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 74846.27124078195,
            "unit": "ns/iter",
            "extra": "iterations: 9357\ncpu: 74845.30394357171 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2054169.5117646905,
            "unit": "ns/iter",
            "extra": "iterations: 340\ncpu: 2053703.0029411768 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1606271.229885069,
            "unit": "ns/iter",
            "extra": "iterations: 435\ncpu: 1605896.1011494256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 19811248.7428574,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 19806223.77142855 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 98253013.71428452,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 98226704 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1367744.7303149381,
            "unit": "ns/iter",
            "extra": "iterations: 508\ncpu: 1367724.2224409461 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 131005077.00000036,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 130990180.59999993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 118466569.83333285,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 118443074.16666667 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 14991571.063829878,
            "unit": "ns/iter",
            "extra": "iterations: 47\ncpu: 14988117.021276591 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 592345244.99999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 592255206.9999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2557908.390510966,
            "unit": "ns/iter",
            "extra": "iterations: 274\ncpu: 2557374.390510945 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 109640105.83333324,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 109632929.33333336 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 813117743.0000066,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 812942056.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 2638842639.0000033,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2638578618.0000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 2455854681.0000052,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 2455607238.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2398345.0273972317,
            "unit": "ns/iter",
            "extra": "iterations: 292\ncpu: 2398146.017123279 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2499892.2329749386,
            "unit": "ns/iter",
            "extra": "iterations: 279\ncpu: 2499636.4623655947 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3527493.378787885,
            "unit": "ns/iter",
            "extra": "iterations: 198\ncpu: 3527395.0303030275 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3327873.0285713566,
            "unit": "ns/iter",
            "extra": "iterations: 210\ncpu: 3327629.261904771 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18510.225317395063,
            "unit": "ns/iter",
            "extra": "iterations: 37729\ncpu: 18509.65321105779 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 53381.13173926394,
            "unit": "ns/iter",
            "extra": "iterations: 13132\ncpu: 53378.27459640576 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 509615.53047895373,
            "unit": "ns/iter",
            "extra": "iterations: 1378\ncpu: 509560.77576197457 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 369970.2288770064,
            "unit": "ns/iter",
            "extra": "iterations: 1870\ncpu: 369940.273262032 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1227679.7165492508,
            "unit": "ns/iter",
            "extra": "iterations: 568\ncpu: 1227571.9031690115 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 4812561.812499894,
            "unit": "ns/iter",
            "extra": "iterations: 144\ncpu: 4812201.215277787 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 698564978.0000074,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 698506677.0000011 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6966.74057106436,
            "unit": "ns/iter",
            "extra": "iterations: 100409\ncpu: 6966.725034608453 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7533.743114904577,
            "unit": "ns/iter",
            "extra": "iterations: 92555\ncpu: 7533.060482956066 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 9848.213274885022,
            "unit": "ns/iter",
            "extra": "iterations: 70946\ncpu: 9844.269387985205 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 22513.943495569747,
            "unit": "ns/iter",
            "extra": "iterations: 31148\ncpu: 22506.464074740077 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 111299.30858244756,
            "unit": "ns/iter",
            "extra": "iterations: 6222\ncpu: 111265.80183220856 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2659355.67680608,
            "unit": "ns/iter",
            "extra": "iterations: 263\ncpu: 2658703.7262357343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 17287795.650000248,
            "unit": "ns/iter",
            "extra": "iterations: 40\ncpu: 17286087.150000107 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "127d7ad94febe2461be1249ae076447078168c28",
          "message": "Fix debug build again",
          "timestamp": "2026-12-25T20:38:27+01:00",
          "tree_id": "cf35cf03ac862ec7f866e6c13775226505355add",
          "url": "https://github.com/marcluque/YASER/commit/127d7ad94febe2461be1249ae076447078168c28"
        },
        "date": 1798227623384,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 456.97620802107184,
            "unit": "ns/iter",
            "extra": "iterations: 1530768\ncpu: 456.969856960689 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 104506.60616028727,
            "unit": "ns/iter",
            "extra": "iterations: 6688\ncpu: 104487.7803528708 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 17178994.594595175,
            "unit": "ns/iter",
            "extra": "iterations: 37\ncpu: 17178251.675675675 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 154023.88268031934,
            "unit": "ns/iter",
            "extra": "iterations: 4492\ncpu: 154010.07591273377 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 117570.32295586803,
            "unit": "ns/iter",
            "extra": "iterations: 5846\ncpu: 117566.30807389678 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2268614.5064935465,
            "unit": "ns/iter",
            "extra": "iterations: 308\ncpu: 2268457.8571428577 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1764231.0501253377,
            "unit": "ns/iter",
            "extra": "iterations: 399\ncpu: 1764167.8496240599 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 22829896.45161321,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22829082.83870968 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 135645924.00000495,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 135636663.20000023 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1545530.6814159201,
            "unit": "ns/iter",
            "extra": "iterations: 452\ncpu: 1544970.134955753 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 176913858.00000602,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 176858430.7500003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 158362751.25000298,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 158323407.49999973 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 17248886.780488115,
            "unit": "ns/iter",
            "extra": "iterations: 41\ncpu: 17243047.999999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 864898106.9999877,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 864667065.999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2729237.1828794177,
            "unit": "ns/iter",
            "extra": "iterations: 257\ncpu: 2728633.0817120643 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 143014344.6000045,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 143010268.80000016 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 1170528716.9999962,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1170120212.0000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 3957084309.999999,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3956578889.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3479234216.9999986,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3479006601.9999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2904182.2083333577,
            "unit": "ns/iter",
            "extra": "iterations: 240\ncpu: 2903880.599999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 3084458.5286344015,
            "unit": "ns/iter",
            "extra": "iterations: 227\ncpu: 3084363.5506607997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 4424456.854430498,
            "unit": "ns/iter",
            "extra": "iterations: 158\ncpu: 4424315.715189871 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3717177.4361702753,
            "unit": "ns/iter",
            "extra": "iterations: 188\ncpu: 3717081.2978723473 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 12848.448773952,
            "unit": "ns/iter",
            "extra": "iterations: 54484\ncpu: 12847.793315468794 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 48247.132891284535,
            "unit": "ns/iter",
            "extra": "iterations: 14478\ncpu: 48245.43921812401 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 569780.6503667602,
            "unit": "ns/iter",
            "extra": "iterations: 1227\ncpu: 569765.3463732677 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 434035.70174346707,
            "unit": "ns/iter",
            "extra": "iterations: 1606\ncpu: 434026.4669987566 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1380312.8359684127,
            "unit": "ns/iter",
            "extra": "iterations: 506\ncpu: 1380258.2075098811 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 5724767.770491876,
            "unit": "ns/iter",
            "extra": "iterations: 122\ncpu: 5724661.319672103 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 983461223.9999956,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 983373983.9999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2528.5248353046545,
            "unit": "ns/iter",
            "extra": "iterations: 276723\ncpu: 2528.4228452279053 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3084.2679984592955,
            "unit": "ns/iter",
            "extra": "iterations: 228464\ncpu: 3084.101832236153 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5157.398964455568,
            "unit": "ns/iter",
            "extra": "iterations: 135774\ncpu: 5157.310862168032 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 18076.751659477384,
            "unit": "ns/iter",
            "extra": "iterations: 38717\ncpu: 18075.63822093664 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 240111.4131193312,
            "unit": "ns/iter",
            "extra": "iterations: 2866\ncpu: 240107.46057222743 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2910699.7385892454,
            "unit": "ns/iter",
            "extra": "iterations: 241\ncpu: 2910544.8132780045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 19357215.916666664,
            "unit": "ns/iter",
            "extra": "iterations: 36\ncpu: 19356861.944444463 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "4e362708cb511f0f003d6145e52aab44fd3a650a",
          "message": "Stop watching unary clauses",
          "timestamp": "2026-12-25T20:48:40+01:00",
          "tree_id": "bb23dec95daf3d33f8f7e7f5348337db8b8eb228",
          "url": "https://github.com/marcluque/YASER/commit/4e362708cb511f0f003d6145e52aab44fd3a650a"
        },
        "date": 1798228237122,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 549.7747178042583,
            "unit": "ns/iter",
            "extra": "iterations: 1290062\ncpu: 549.7849188643647 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 113366.00847457495,
            "unit": "ns/iter",
            "extra": "iterations: 6136\ncpu: 113365.39993481094 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 17966069.999999944,
            "unit": "ns/iter",
            "extra": "iterations: 36\ncpu: 17966595.861111116 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 182031.28172654577,
            "unit": "ns/iter",
            "extra": "iterations: 3869\ncpu: 182030.27268027916 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 143874.57113696725,
            "unit": "ns/iter",
            "extra": "iterations: 4899\ncpu: 143878.49846907536 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2508058.352518003,
            "unit": "ns/iter",
            "extra": "iterations: 278\ncpu: 2508042.6726618716 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1930591.9723757086,
            "unit": "ns/iter",
            "extra": "iterations: 362\ncpu: 1930661.4337016572 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 25473205.357142955,
            "unit": "ns/iter",
            "extra": "iterations: 28\ncpu: 25473168.392857164 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 146091293.8000007,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 146088338.19999987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1681990.6144578236,
            "unit": "ns/iter",
            "extra": "iterations: 415\ncpu: 1681979.2240963855 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 190524159.24999976,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 190520508.75000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 168654619.9999981,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 168663957.24999973 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 19276019.55263133,
            "unit": "ns/iter",
            "extra": "iterations: 38\ncpu: 19275796.289473705 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 917869746.9999975,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 917895994.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2883961.334710778,
            "unit": "ns/iter",
            "extra": "iterations: 242\ncpu: 2883835.0743801617 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 151712467.3999973,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151717643.39999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 1254694446.000002,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1254673446 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 4254201992.0000057,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 4253852202.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 3711957271.000003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 3711720189.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 3190800.4816513225,
            "unit": "ns/iter",
            "extra": "iterations: 218\ncpu: 3190957.495412842 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 3385749.5748792016,
            "unit": "ns/iter",
            "extra": "iterations: 207\ncpu: 3385691.599033817 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 4816800.32413794,
            "unit": "ns/iter",
            "extra": "iterations: 145\ncpu: 4816950.434482765 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 4219838.96551722,
            "unit": "ns/iter",
            "extra": "iterations: 174\ncpu: 4219854.729885054 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 14686.320934997411,
            "unit": "ns/iter",
            "extra": "iterations: 47829\ncpu: 14686.436199795096 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 53713.371553308716,
            "unit": "ns/iter",
            "extra": "iterations: 13056\ncpu: 53712.53102022059 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 630571.9550359622,
            "unit": "ns/iter",
            "extra": "iterations: 1112\ncpu: 630601.6465827342 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 484311.83379501454,
            "unit": "ns/iter",
            "extra": "iterations: 1444\ncpu: 484310.74861495796 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1507952.2777777524,
            "unit": "ns/iter",
            "extra": "iterations: 468\ncpu: 1508007.5213675273 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 6155935.088495511,
            "unit": "ns/iter",
            "extra": "iterations: 113\ncpu: 6155661.132743363 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 1050446805.9999965,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 1050457802.0000039 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2929.8012882555004,
            "unit": "ns/iter",
            "extra": "iterations: 239704\ncpu: 2929.768856589793 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3559.719581869471,
            "unit": "ns/iter",
            "extra": "iterations: 197259\ncpu: 3559.891797078991 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5811.785876314214,
            "unit": "ns/iter",
            "extra": "iterations: 120790\ncpu: 5811.7742528354875 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 19619.53067095316,
            "unit": "ns/iter",
            "extra": "iterations: 35457\ncpu: 19620.20828045235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 265301.03941267444,
            "unit": "ns/iter",
            "extra": "iterations: 2588\ncpu: 265301.5479134481 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 3181388.8027522755,
            "unit": "ns/iter",
            "extra": "iterations: 218\ncpu: 3181473.1192660546 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 21294752.575757794,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 21294282.939394057 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "44f1c1faf42159fae3b622e56202087b2793c1ae",
          "message": "Add drat-trim as submodule",
          "timestamp": "2026-12-25T21:07:21+01:00",
          "tree_id": "1b3c356ec60ce8ae40bbb8109cdeb3c52a8f89b2",
          "url": "https://github.com/marcluque/YASER/commit/44f1c1faf42159fae3b622e56202087b2793c1ae"
        },
        "date": 1798229360430,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 411.5896639702721,
            "unit": "ns/iter",
            "extra": "iterations: 1701040\ncpu: 411.57857781122135 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 105031.70757258357,
            "unit": "ns/iter",
            "extra": "iterations: 6682\ncpu: 105020.41140377133 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 16894586.5384616,
            "unit": "ns/iter",
            "extra": "iterations: 39\ncpu: 16893030.43589744 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 128513.03217960552,
            "unit": "ns/iter",
            "extra": "iterations: 5345\ncpu: 128507.29429373246 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 96369.82428024635,
            "unit": "ns/iter",
            "extra": "iterations: 7051\ncpu: 96360.02127357823 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 1894675.4135134516,
            "unit": "ns/iter",
            "extra": "iterations: 370\ncpu: 1894417.675675677 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1465070.312368929,
            "unit": "ns/iter",
            "extra": "iterations: 477\ncpu: 1464232.6394129992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 18147795.000000034,
            "unit": "ns/iter",
            "extra": "iterations: 39\ncpu: 18147217.87179489 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 41050279.17647168,
            "unit": "ns/iter",
            "extra": "iterations: 17\ncpu: 41043775.47058819 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1151680.3525535366,
            "unit": "ns/iter",
            "extra": "iterations: 607\ncpu: 1151645.2240527184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 58408807.41666628,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 58401189.833333276 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 53059791.15384547,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53051246.615384616 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 10886223.531250129,
            "unit": "ns/iter",
            "extra": "iterations: 64\ncpu: 10884588.609374996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 109136956.99999928,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 109134208.0000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2702298.08880305,
            "unit": "ns/iter",
            "extra": "iterations: 259\ncpu: 2702216.9961389964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 38827615.05555424,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 38824215.44444448 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 234089474.3333403,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 234061143.33333328 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 542511519.9999766,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 542496312.9999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 942577102.9999907,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 942006815.000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1660354.8954869157,
            "unit": "ns/iter",
            "extra": "iterations: 421\ncpu: 1660153.605700713 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1692528.5230024215,
            "unit": "ns/iter",
            "extra": "iterations: 413\ncpu: 1692288.714285718 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2253025.366559533,
            "unit": "ns/iter",
            "extra": "iterations: 311\ncpu: 2252830.3408360193 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2690934.1000000187,
            "unit": "ns/iter",
            "extra": "iterations: 260\ncpu: 2690705.2730769203 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 12782.955889551647,
            "unit": "ns/iter",
            "extra": "iterations: 55157\ncpu: 12782.452979676202 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 44178.129001644644,
            "unit": "ns/iter",
            "extra": "iterations: 15806\ncpu: 44175.635075288 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 463841.04310345737,
            "unit": "ns/iter",
            "extra": "iterations: 1508\ncpu: 463750.25729442836 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 338655.4883381942,
            "unit": "ns/iter",
            "extra": "iterations: 2058\ncpu: 338593.5116618068 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 988837.3974540293,
            "unit": "ns/iter",
            "extra": "iterations: 707\ncpu: 988677.8712871284 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3187354.790909131,
            "unit": "ns/iter",
            "extra": "iterations: 220\ncpu: 3186813.9954545395 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 244691982.99999562,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 244675006.33333352 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2472.548868626738,
            "unit": "ns/iter",
            "extra": "iterations: 283505\ncpu: 2472.365478562985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3049.8952312202205,
            "unit": "ns/iter",
            "extra": "iterations: 228570\ncpu: 3049.697510609443 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5005.041006670385,
            "unit": "ns/iter",
            "extra": "iterations: 140026\ncpu: 5004.733742304993 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 15745.310211859967,
            "unit": "ns/iter",
            "extra": "iterations: 44605\ncpu: 15744.817800695017 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 214129.00651163253,
            "unit": "ns/iter",
            "extra": "iterations: 3225\ncpu: 214119.73271317792 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2533700.264492765,
            "unit": "ns/iter",
            "extra": "iterations: 276\ncpu: 2533620.6920289784 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 15990151.818181692,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 15989434.681818146 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "1ed2aa5e4f5eaa98bd199e828221b4b486ab73c5",
          "message": "Add blocker for watches",
          "timestamp": "2026-12-25T22:31:56+01:00",
          "tree_id": "8dfe4c427bbe5a77c3ad3bcd023fbc9cfcf77a41",
          "url": "https://github.com/marcluque/YASER/commit/1ed2aa5e4f5eaa98bd199e828221b4b486ab73c5"
        },
        "date": 1798234443347,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 316.6303245488702,
            "unit": "ns/iter",
            "extra": "iterations: 2312872\ncpu: 316.58625423283263 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 96874.6869589123,
            "unit": "ns/iter",
            "extra": "iterations: 7277\ncpu: 96872.30493335165 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 17596227.137930546,
            "unit": "ns/iter",
            "extra": "iterations: 29\ncpu: 17595752.48275863 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 60517.804008907646,
            "unit": "ns/iter",
            "extra": "iterations: 11674\ncpu: 60513.572211752624 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 57368.87828675386,
            "unit": "ns/iter",
            "extra": "iterations: 12094\ncpu: 57359.61865387793 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2178604.2012384324,
            "unit": "ns/iter",
            "extra": "iterations: 323\ncpu: 2178231.501547987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1471501.6767895983,
            "unit": "ns/iter",
            "extra": "iterations: 461\ncpu: 1471490.9110629067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 21547156.999999702,
            "unit": "ns/iter",
            "extra": "iterations: 34\ncpu: 21543513.117647063 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 32457709.590908412,
            "unit": "ns/iter",
            "extra": "iterations: 22\ncpu: 32449240.136363614 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 899613.3298701175,
            "unit": "ns/iter",
            "extra": "iterations: 770\ncpu: 899609.2142857143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 20301778.885714483,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 20300576.657142855 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 62521912.090909906,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 62521939.99999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 8109578.156626322,
            "unit": "ns/iter",
            "extra": "iterations: 83\ncpu: 8109204.963855413 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 57840275.399999544,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 57835435.09999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2067883.3043477614,
            "unit": "ns/iter",
            "extra": "iterations: 345\ncpu: 2067853.4260869583 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 42730013.875001304,
            "unit": "ns/iter",
            "extra": "iterations: 16\ncpu: 42728498.56249994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 138686494.79999816,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 138683987.39999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 234093740.3333309,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 234077165.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 338933223.50000685,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 338897882.5000013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1501607.8712445851,
            "unit": "ns/iter",
            "extra": "iterations: 466\ncpu: 1501501.7489270363 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1422602.5770833315,
            "unit": "ns/iter",
            "extra": "iterations: 480\ncpu: 1422595.0000000005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 1522854.722342714,
            "unit": "ns/iter",
            "extra": "iterations: 461\ncpu: 1522790.1062906787 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2129366.9969511637,
            "unit": "ns/iter",
            "extra": "iterations: 328\ncpu: 2129323.5121951182 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 14848.26482322495,
            "unit": "ns/iter",
            "extra": "iterations: 47122\ncpu: 14847.692903527017 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 39070.92401232805,
            "unit": "ns/iter",
            "extra": "iterations: 17845\ncpu: 39070.05715886804 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 332907.10282160994,
            "unit": "ns/iter",
            "extra": "iterations: 2091\ncpu: 332887.7819225256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 246441.1086130436,
            "unit": "ns/iter",
            "extra": "iterations: 3158\ncpu: 246436.70297656814 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 754341.1541802268,
            "unit": "ns/iter",
            "extra": "iterations: 921\ncpu: 754265.6862106412 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2422223.999999978,
            "unit": "ns/iter",
            "extra": "iterations: 283\ncpu: 2422172.070671378 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 86533270.00000033,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 86527907.25000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6095.823416944968,
            "unit": "ns/iter",
            "extra": "iterations: 118205\ncpu: 6095.692914851321 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 6383.758570379996,
            "unit": "ns/iter",
            "extra": "iterations: 110351\ncpu: 6383.7015070094585 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 8143.435427082677,
            "unit": "ns/iter",
            "extra": "iterations: 85206\ncpu: 8142.918057413764 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 17870.306876598886,
            "unit": "ns/iter",
            "extra": "iterations: 40267\ncpu: 17870.143591526557 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 79165.97347275644,
            "unit": "ns/iter",
            "extra": "iterations: 9085\ncpu: 79162.07804072631 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 1930997.9918477677,
            "unit": "ns/iter",
            "extra": "iterations: 368\ncpu: 1930951.7907608696 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 9840221.422535133,
            "unit": "ns/iter",
            "extra": "iterations: 71\ncpu: 9840031.971830893 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "6c1a7c35a17151b49bd44ad9d94e1e174de28cd2",
          "message": "User 32 bit for clause indices",
          "timestamp": "2026-12-25T23:50:32+01:00",
          "tree_id": "3199cd7006d4a977c0af3839cfef1e34cb272b47",
          "url": "https://github.com/marcluque/YASER/commit/6c1a7c35a17151b49bd44ad9d94e1e174de28cd2"
        },
        "date": 1798239151917,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 577.6861755182724,
            "unit": "ns/iter",
            "extra": "iterations: 1205094\ncpu: 577.5317950300972 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 146993.75695029862,
            "unit": "ns/iter",
            "extra": "iterations: 4748\ncpu: 146956.34456613314 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 26394786.99999927,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 26392698.72 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 158753.5227272693,
            "unit": "ns/iter",
            "extra": "iterations: 4400\ncpu: 158728.55295454536 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 146804.70840300035,
            "unit": "ns/iter",
            "extra": "iterations: 4784\ncpu: 146783.55685618724 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2794039.14400018,
            "unit": "ns/iter",
            "extra": "iterations: 250\ncpu: 2793526.728 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1934928.8379122664,
            "unit": "ns/iter",
            "extra": "iterations: 364\ncpu: 1934376.5247252737 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 27054148.23077053,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 27047311.961538456 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 47957711.9333347,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 47944726.799999945 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1418471.4462152193,
            "unit": "ns/iter",
            "extra": "iterations: 502\ncpu: 1418037.1075697197 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 32832172.809521794,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 32823021.666666668 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 101093628.28572038,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 101063839.71428582 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 12820167.21818102,
            "unit": "ns/iter",
            "extra": "iterations: 55\ncpu: 12819817.672727298 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 94530559.87499681,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 94526510.62499996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3394438.932038779,
            "unit": "ns/iter",
            "extra": "iterations: 206\ncpu: 3394380.368932035 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 68164694.10000536,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 68148831.1999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 244426946.66667345,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 244366711.33333358 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 372625788.500045,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 372611262.4999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 499009743.99997723,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 498933678.50000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2138380.2852760903,
            "unit": "ns/iter",
            "extra": "iterations: 326\ncpu: 2137926.4785276083 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2086427.9940473991,
            "unit": "ns/iter",
            "extra": "iterations: 336\ncpu: 2086146.633928566 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2222405.8917196076,
            "unit": "ns/iter",
            "extra": "iterations: 314\ncpu: 2222088.8917197413 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3207464.1926603005,
            "unit": "ns/iter",
            "extra": "iterations: 218\ncpu: 3207058.160550462 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18161.322278955344,
            "unit": "ns/iter",
            "extra": "iterations: 38386\ncpu: 18159.02959412283 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 61953.15180701875,
            "unit": "ns/iter",
            "extra": "iterations: 11317\ncpu: 61951.85694088556 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 565124.197240263,
            "unit": "ns/iter",
            "extra": "iterations: 1232\ncpu: 565053.5681818199 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 423849.80097085424,
            "unit": "ns/iter",
            "extra": "iterations: 1648\ncpu: 423841.5376213587 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1191362.5085034808,
            "unit": "ns/iter",
            "extra": "iterations: 588\ncpu: 1191267.435374151 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 4002671.27544949,
            "unit": "ns/iter",
            "extra": "iterations: 167\ncpu: 4002524.580838317 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 133792083.39999878,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 133781180.39999977 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 3684.9272653562525,
            "unit": "ns/iter",
            "extra": "iterations: 189937\ncpu: 3684.675908327495 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 4526.029647879319,
            "unit": "ns/iter",
            "extra": "iterations: 155458\ncpu: 4525.739344388826 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 7310.470017353078,
            "unit": "ns/iter",
            "extra": "iterations: 96239\ncpu: 7310.2684878271575 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 22175.883052023066,
            "unit": "ns/iter",
            "extra": "iterations: 31638\ncpu: 22174.984322650005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 241668.80576526793,
            "unit": "ns/iter",
            "extra": "iterations: 2914\ncpu: 241656.68119423414 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2540856.352726967,
            "unit": "ns/iter",
            "extra": "iterations: 275\ncpu: 2540783.2909090966 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 13381613.826923583,
            "unit": "ns/iter",
            "extra": "iterations: 52\ncpu: 13380342.519230755 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "13feacd4700d7d1c3cbffc603d6a888218871c83",
          "message": "Stop early when empty clause is found and return UNSAT",
          "timestamp": "2026-12-26T12:03:31+01:00",
          "tree_id": "ed2b1fbc02b3b5323ff50fe2230e0ab324d91f85",
          "url": "https://github.com/marcluque/YASER/commit/13feacd4700d7d1c3cbffc603d6a888218871c83"
        },
        "date": 1798283497198,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 645.6298703715162,
            "unit": "ns/iter",
            "extra": "iterations: 1047995\ncpu: 645.5046321785886 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 157455.26947320544,
            "unit": "ns/iter",
            "extra": "iterations: 4442\ncpu: 157417.5128320576 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 25892968.5925927,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 25891707.481481474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 107842.8034755151,
            "unit": "ns/iter",
            "extra": "iterations: 6330\ncpu: 107834.78072669826 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 102189.56604875172,
            "unit": "ns/iter",
            "extra": "iterations: 6851\ncpu: 102186.90862647785 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2737809.828124993,
            "unit": "ns/iter",
            "extra": "iterations: 256\ncpu: 2737659.6757812505 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1883380.65229114,
            "unit": "ns/iter",
            "extra": "iterations: 371\ncpu: 1883323.1617250668 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 25718297.814815167,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 25716095.96296298 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 50972635.85714375,
            "unit": "ns/iter",
            "extra": "iterations: 14\ncpu: 50971229.50000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1397021.5318724955,
            "unit": "ns/iter",
            "extra": "iterations: 502\ncpu: 1396840.545816733 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 34924268.049999796,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 34919754.099999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 106452441.33333164,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 106437927.99999978 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 14028219.759999843,
            "unit": "ns/iter",
            "extra": "iterations: 50\ncpu: 14025430.239999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 93361332.8571466,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 93358362.99999987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3279246.760563426,
            "unit": "ns/iter",
            "extra": "iterations: 213\ncpu: 3279022.3896713653 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 67789882.19999745,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67788620.29999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 250762981.3333286,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 250752602.99999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 399910038.999991,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 399872521.9999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 538349936.000003,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 538337041.9999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2237913.348242767,
            "unit": "ns/iter",
            "extra": "iterations: 313\ncpu: 2237810.8626198084 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2149701.8328174036,
            "unit": "ns/iter",
            "extra": "iterations: 323\ncpu: 2149642.1362229097 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2322312.823920311,
            "unit": "ns/iter",
            "extra": "iterations: 301\ncpu: 2322203.049833879 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3349663.0483092163,
            "unit": "ns/iter",
            "extra": "iterations: 207\ncpu: 3349649.531400967 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 23243.383815935693,
            "unit": "ns/iter",
            "extra": "iterations: 30598\ncpu: 23242.35012092299 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 66145.99872835797,
            "unit": "ns/iter",
            "extra": "iterations: 10223\ncpu: 66144.8489680134 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 548067.8125984352,
            "unit": "ns/iter",
            "extra": "iterations: 1270\ncpu: 548029.9874015743 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 412268.6160609683,
            "unit": "ns/iter",
            "extra": "iterations: 1706\ncpu: 412260.9378663546 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1199214.824531552,
            "unit": "ns/iter",
            "extra": "iterations: 587\ncpu: 1199146.960817718 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 4035100.0523255053,
            "unit": "ns/iter",
            "extra": "iterations: 172\ncpu: 4034885.4360465035 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 154355244.39999995,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 154343398.0000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 7872.561530169959,
            "unit": "ns/iter",
            "extra": "iterations: 89062\ncpu: 7872.319361792942 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 8826.016244445067,
            "unit": "ns/iter",
            "extra": "iterations: 79658\ncpu: 8825.73530593283 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 12033.200548320674,
            "unit": "ns/iter",
            "extra": "iterations: 58360\ncpu: 12032.813074023292 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 29029.33197935167,
            "unit": "ns/iter",
            "extra": "iterations: 23634\ncpu: 29028.99475332143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 219369.64382269146,
            "unit": "ns/iter",
            "extra": "iterations: 3181\ncpu: 219359.49009745425 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2419290.1660900363,
            "unit": "ns/iter",
            "extra": "iterations: 289\ncpu: 2419250.8858131412 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 12305010.473683925,
            "unit": "ns/iter",
            "extra": "iterations: 57\ncpu: 12304135.26315781 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "04ea89c54fba86eb65ffd618ddb2c3b41bc51c46",
          "message": "Make the learnt clause limit dynamic",
          "timestamp": "2026-12-26T13:09:39+01:00",
          "tree_id": "1af4871f01fbefbbd3caaccb6c6ac68f9cce35f7",
          "url": "https://github.com/marcluque/YASER/commit/04ea89c54fba86eb65ffd618ddb2c3b41bc51c46"
        },
        "date": 1798287105872,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 416.85941964716596,
            "unit": "ns/iter",
            "extra": "iterations: 1677738\ncpu: 416.8323957614359 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 112689.49243399846,
            "unit": "ns/iter",
            "extra": "iterations: 6212\ncpu: 112665.8620412106 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 18116187.2857144,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 18114101.942857135 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 127058.7844112744,
            "unit": "ns/iter",
            "extra": "iterations: 5427\ncpu: 127047.74718997603 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 118932.90327046366,
            "unit": "ns/iter",
            "extra": "iterations: 5779\ncpu: 118925.39626232909 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2443877.3951048106,
            "unit": "ns/iter",
            "extra": "iterations: 286\ncpu: 2443795.3391608377 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1668577.1387559809,
            "unit": "ns/iter",
            "extra": "iterations: 418\ncpu: 1668535.4066985645 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 23624280.699999645,
            "unit": "ns/iter",
            "extra": "iterations: 30\ncpu: 23623181.33333332 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 29530503.708331916,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29529562.625000026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1127223.2459807722,
            "unit": "ns/iter",
            "extra": "iterations: 622\ncpu: 1127151.2122186488 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 69968651.79999645,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 69959380.69999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 39422254.888888925,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 39418947.22222214 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 10246889.970588312,
            "unit": "ns/iter",
            "extra": "iterations: 68\ncpu: 10244626.382352952 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 54129963.16666371,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 54125098.24999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2700792.559845559,
            "unit": "ns/iter",
            "extra": "iterations: 259\ncpu: 2700530.339768343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 49595671.46153614,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 49587529.61538461 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 177018873.250006,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 177010447.00000024 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 219943583.66667178,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 219924368.3333331 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 141090008.6000083,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 141045281.6000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1794406.6128205366,
            "unit": "ns/iter",
            "extra": "iterations: 390\ncpu: 1793763.9512820554 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1752167.1149999916,
            "unit": "ns/iter",
            "extra": "iterations: 400\ncpu: 1751516.4824999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2430645.29757773,
            "unit": "ns/iter",
            "extra": "iterations: 289\ncpu: 2430189.564013847 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2598579.888475895,
            "unit": "ns/iter",
            "extra": "iterations: 269\ncpu: 2597693.189591083 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 12920.222828792974,
            "unit": "ns/iter",
            "extra": "iterations: 54221\ncpu: 12918.014201139807 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 45492.563787354775,
            "unit": "ns/iter",
            "extra": "iterations: 15293\ncpu: 45484.61086771728 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 451733.42995481426,
            "unit": "ns/iter",
            "extra": "iterations: 1549\ncpu: 451699.3783085853 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 335241.4526315906,
            "unit": "ns/iter",
            "extra": "iterations: 2090\ncpu: 335225.70574162743 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 951790.0804911049,
            "unit": "ns/iter",
            "extra": "iterations: 733\ncpu: 951723.5729877215 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3107850.3777777967,
            "unit": "ns/iter",
            "extra": "iterations: 225\ncpu: 3107601.4977777787 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 105481918.8571433,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 105471794.14285676 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2422.9458538445324,
            "unit": "ns/iter",
            "extra": "iterations: 288460\ncpu: 2422.786122859324 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3071.5753613332145,
            "unit": "ns/iter",
            "extra": "iterations: 227975\ncpu: 3071.2378725737485 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5196.112000475968,
            "unit": "ns/iter",
            "extra": "iterations: 134428\ncpu: 5195.54121909127 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 16376.977826583472,
            "unit": "ns/iter",
            "extra": "iterations: 42799\ncpu: 16375.555153157762 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 201906.71715975643,
            "unit": "ns/iter",
            "extra": "iterations: 3380\ncpu: 201869.27869822527 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2230648.439490541,
            "unit": "ns/iter",
            "extra": "iterations: 314\ncpu: 2230584.4076433135 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 15489407.911112115,
            "unit": "ns/iter",
            "extra": "iterations: 45\ncpu: 15488851.066666756 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "5eb4aded840b726ba60e6c53c9edd8e00bf5eda7",
          "message": "Try to not do too many restarts by alternating phases of (no) restarts",
          "timestamp": "2026-12-26T13:40:28+01:00",
          "tree_id": "874884c36efd9ace28631b73d5e4ad5996742ec9",
          "url": "https://github.com/marcluque/YASER/commit/5eb4aded840b726ba60e6c53c9edd8e00bf5eda7"
        },
        "date": 1798288938734,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 549.0794634026064,
            "unit": "ns/iter",
            "extra": "iterations: 1293111\ncpu: 549.0245006035832 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 121767.25284821622,
            "unit": "ns/iter",
            "extra": "iterations: 5442\ncpu: 121762.76791620727 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 19913295.382353038,
            "unit": "ns/iter",
            "extra": "iterations: 34\ncpu: 19911105.70588235 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 79060.98692368422,
            "unit": "ns/iter",
            "extra": "iterations: 8871\ncpu: 79056.85345507835 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 75406.39270246815,
            "unit": "ns/iter",
            "extra": "iterations: 9236\ncpu: 75373.15753572973 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2361879.5304053808,
            "unit": "ns/iter",
            "extra": "iterations: 296\ncpu: 2361029.868243246 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1620470.009389681,
            "unit": "ns/iter",
            "extra": "iterations: 426\ncpu: 1619705.2816901417 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 22218222.468749717,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22207126.218749985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 34760020.60000028,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 34722439.15000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1095536.5949764652,
            "unit": "ns/iter",
            "extra": "iterations: 637\ncpu: 1095130.5400313963 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 25029378.71428555,
            "unit": "ns/iter",
            "extra": "iterations: 28\ncpu: 25028091.499999974 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 63654083.90909073,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 63643802.09090906 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 10094754.9420291,
            "unit": "ns/iter",
            "extra": "iterations: 69\ncpu: 10092154.333333313 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 70879675.99999985,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 70865991.70000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2564754.3846153854,
            "unit": "ns/iter",
            "extra": "iterations: 273\ncpu: 2563868.9194139233 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 51851187.15384582,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 51833152.307692304 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 175904760.75000083,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 175872174.74999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 201746224.33333412,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 201725502.6666665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 280372082.333334,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 280276069.0000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1834827.7244094664,
            "unit": "ns/iter",
            "extra": "iterations: 381\ncpu: 1834667.8582677196 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1773920.3611111278,
            "unit": "ns/iter",
            "extra": "iterations: 396\ncpu: 1773294.3787878759 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 1874834.5561497272,
            "unit": "ns/iter",
            "extra": "iterations: 374\ncpu: 1874450.9572192533 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2613317.406716432,
            "unit": "ns/iter",
            "extra": "iterations: 268\ncpu: 2612878.007462681 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18703.575226228873,
            "unit": "ns/iter",
            "extra": "iterations: 37241\ncpu: 18700.61558497356 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 52068.46851479287,
            "unit": "ns/iter",
            "extra": "iterations: 13419\ncpu: 52057.37342573965 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 405966.18045112403,
            "unit": "ns/iter",
            "extra": "iterations: 1729\ncpu: 405878.4598033543 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 297811.4134410875,
            "unit": "ns/iter",
            "extra": "iterations: 2351\ncpu: 297744.65716716286 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 943930.1478494641,
            "unit": "ns/iter",
            "extra": "iterations: 744\ncpu: 943752.548387097 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3127897.488789202,
            "unit": "ns/iter",
            "extra": "iterations: 223\ncpu: 3127536.130044844 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 107335776.50000115,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 107320606.66666676 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6883.829355057483,
            "unit": "ns/iter",
            "extra": "iterations: 101761\ncpu: 6883.302296557592 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7521.6774847869365,
            "unit": "ns/iter",
            "extra": "iterations: 93177\ncpu: 7521.01614132242 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 9970.729101024814,
            "unit": "ns/iter",
            "extra": "iterations: 70458\ncpu: 9969.382596724303 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 22808.455322480382,
            "unit": "ns/iter",
            "extra": "iterations: 30653\ncpu: 22806.103937624364 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 103819.3682251343,
            "unit": "ns/iter",
            "extra": "iterations: 6716\ncpu: 103812.2297498511 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2112682.1722054165,
            "unit": "ns/iter",
            "extra": "iterations: 331\ncpu: 2112618.984894259 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 10836758.676923243,
            "unit": "ns/iter",
            "extra": "iterations: 65\ncpu: 10835805.199999982 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "e907fd5f0056c2f5539ed82344d6c22cb296fe78",
          "message": "Start with restarts allowed",
          "timestamp": "2026-12-26T13:43:16+01:00",
          "tree_id": "c317b5ee2b8f125d04ebc16d92f2ecb6d4f8f572",
          "url": "https://github.com/marcluque/YASER/commit/e907fd5f0056c2f5539ed82344d6c22cb296fe78"
        },
        "date": 1798289107204,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 559.5702981743884,
            "unit": "ns/iter",
            "extra": "iterations: 1276669\ncpu: 559.5280703142319 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 122987.38038631831,
            "unit": "ns/iter",
            "extra": "iterations: 5384\ncpu: 122969.62648588407 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 18872462.0588232,
            "unit": "ns/iter",
            "extra": "iterations: 34\ncpu: 18871646.08823529 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 82339.07424403125,
            "unit": "ns/iter",
            "extra": "iterations: 8499\ncpu: 82338.72020237675 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 79152.8624619219,
            "unit": "ns/iter",
            "extra": "iterations: 8863\ncpu: 79149.97935236372 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2378425.433446743,
            "unit": "ns/iter",
            "extra": "iterations: 293\ncpu: 2378225.484641638 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1627393.5446010504,
            "unit": "ns/iter",
            "extra": "iterations: 426\ncpu: 1627299.187793427 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 22096316.812497463,
            "unit": "ns/iter",
            "extra": "iterations: 32\ncpu: 22090827.312500004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 28081609.639998533,
            "unit": "ns/iter",
            "extra": "iterations: 25\ncpu: 28080203.920000028 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1088598.0140187358,
            "unit": "ns/iter",
            "extra": "iterations: 642\ncpu: 1088485.8956386286 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 71820378.60000037,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 71816082.39999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 36077697.70000004,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 36074582.84999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 10043168.838236356,
            "unit": "ns/iter",
            "extra": "iterations: 68\ncpu: 10042624.323529411 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 52551815.91666276,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 52549106.16666668 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2545514.4581817216,
            "unit": "ns/iter",
            "extra": "iterations: 275\ncpu: 2545380.1309090937 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 53500708.9230773,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53497479.23076925 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 191426018.33334538,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 191400300.66666648 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 503530724.49996716,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 503500096.4999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 363053211.00002176,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 363025951.9999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1833580.1125653929,
            "unit": "ns/iter",
            "extra": "iterations: 382\ncpu: 1833513.8089005286 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1768484.4747474922,
            "unit": "ns/iter",
            "extra": "iterations: 396\ncpu: 1768354.2525252523 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2480930.6113073924,
            "unit": "ns/iter",
            "extra": "iterations: 283\ncpu: 2480841.0106007094 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2619994.685393094,
            "unit": "ns/iter",
            "extra": "iterations: 267\ncpu: 2619792.6591760353 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18687.656852034434,
            "unit": "ns/iter",
            "extra": "iterations: 37529\ncpu: 18686.565402755117 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 51253.43591059326,
            "unit": "ns/iter",
            "extra": "iterations: 13645\ncpu: 51248.113228288814 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 404318.33448680025,
            "unit": "ns/iter",
            "extra": "iterations: 1734\ncpu: 404293.57035755547 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 294796.2523128317,
            "unit": "ns/iter",
            "extra": "iterations: 2378\ncpu: 294771.3675357437 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 945816.6896086353,
            "unit": "ns/iter",
            "extra": "iterations: 741\ncpu: 945735.2901484476 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3139040.4819820775,
            "unit": "ns/iter",
            "extra": "iterations: 222\ncpu: 3138688.1171171037 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 195001789.00000265,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 194992851.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6969.039010398204,
            "unit": "ns/iter",
            "extra": "iterations: 97615\ncpu: 6968.537765712211 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7567.709012272022,
            "unit": "ns/iter",
            "extra": "iterations: 92485\ncpu: 7567.131610531443 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 9983.97601047795,
            "unit": "ns/iter",
            "extra": "iterations: 70239\ncpu: 9983.28427227036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 22709.393643902982,
            "unit": "ns/iter",
            "extra": "iterations: 30868\ncpu: 22707.527763379538 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 105894.49174116009,
            "unit": "ns/iter",
            "extra": "iterations: 6599\ncpu: 105888.858160327 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2155027.4369232845,
            "unit": "ns/iter",
            "extra": "iterations: 325\ncpu: 2154820.0246153856 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 14770808.468086971,
            "unit": "ns/iter",
            "extra": "iterations: 47\ncpu: 14769707.446808472 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "bebbe0b934e48752c0e2daa1db3980f92ed36f8b",
          "message": "Add naive simplification of learnt clauses",
          "timestamp": "2026-12-26T15:25:40+01:00",
          "tree_id": "22401bd1e3fee2e8b828e94e566e2a52c7b991e3",
          "url": "https://github.com/marcluque/YASER/commit/bebbe0b934e48752c0e2daa1db3980f92ed36f8b"
        },
        "date": 1798295244393,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 311.5115553108708,
            "unit": "ns/iter",
            "extra": "iterations: 2087049\ncpu: 311.46896646892327 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 93480.56525230934,
            "unit": "ns/iter",
            "extra": "iterations: 7471\ncpu: 93473.23169589078 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 14166408.25000021,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 14164998.75 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 46206.27585517067,
            "unit": "ns/iter",
            "extra": "iterations: 14997\ncpu: 46202.9551243582 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 50654.40072700895,
            "unit": "ns/iter",
            "extra": "iterations: 13755\ncpu: 50650.250163576864 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 1607147.9493087467,
            "unit": "ns/iter",
            "extra": "iterations: 434\ncpu: 1606743.9331797238 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1197389.7277397201,
            "unit": "ns/iter",
            "extra": "iterations: 584\ncpu: 1197094.174657534 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 19170192.81081071,
            "unit": "ns/iter",
            "extra": "iterations: 37\ncpu: 19164588.918918923 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 23647897.966666657,
            "unit": "ns/iter",
            "extra": "iterations: 30\ncpu: 23641444.999999985 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 863102.2374371886,
            "unit": "ns/iter",
            "extra": "iterations: 796\ncpu: 863021.8253768862 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 66570810.80000041,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 66561569.29999994 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 30802896.04347881,
            "unit": "ns/iter",
            "extra": "iterations: 23\ncpu: 30800126.73913038 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 8526513.337349478,
            "unit": "ns/iter",
            "extra": "iterations: 83\ncpu: 8524560.771084338 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 55114112.333334,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 55107333.74999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2076587.0500000007,
            "unit": "ns/iter",
            "extra": "iterations: 360\ncpu: 2076077.197222221 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 40683262.29411793,
            "unit": "ns/iter",
            "extra": "iterations: 17\ncpu: 40664959.23529418 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 48047074.599999934,
            "unit": "ns/iter",
            "extra": "iterations: 15\ncpu: 48015569.99999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 147558542.59999806,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 147511492.19999996 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 309457600.5000036,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 309357542.0000008 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1432441.545081956,
            "unit": "ns/iter",
            "extra": "iterations: 488\ncpu: 1432056.5532786883 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1396728.4297188802,
            "unit": "ns/iter",
            "extra": "iterations: 498\ncpu: 1396351.7550200801 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2900331.2966101384,
            "unit": "ns/iter",
            "extra": "iterations: 236\ncpu: 2897979.9322033925 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2056343.621387307,
            "unit": "ns/iter",
            "extra": "iterations: 346\ncpu: 2055904.8959537575 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 14258.40856246513,
            "unit": "ns/iter",
            "extra": "iterations: 48771\ncpu: 14256.915257017503 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 37850.10117802491,
            "unit": "ns/iter",
            "extra": "iterations: 18166\ncpu: 37840.742320819045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 293196.3336203196,
            "unit": "ns/iter",
            "extra": "iterations: 2323\ncpu: 293083.40594059275 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 211431.3327283714,
            "unit": "ns/iter",
            "extra": "iterations: 3306\ncpu: 211385.3399879004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 739209.8915401293,
            "unit": "ns/iter",
            "extra": "iterations: 922\ncpu: 739156.2895878518 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2356124.414715731,
            "unit": "ns/iter",
            "extra": "iterations: 299\ncpu: 2356005.715719069 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 113812648.5000015,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 113776282.33333385 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6139.567427439893,
            "unit": "ns/iter",
            "extra": "iterations: 115146\ncpu: 6137.662480676701 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 6595.129223280997,
            "unit": "ns/iter",
            "extra": "iterations: 101491\ncpu: 6593.132267885829 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 8262.812608336651,
            "unit": "ns/iter",
            "extra": "iterations: 85959\ncpu: 8261.952209774403 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 17238.589457066286,
            "unit": "ns/iter",
            "extra": "iterations: 40539\ncpu: 17237.921655689526 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 75200.68830477813,
            "unit": "ns/iter",
            "extra": "iterations: 9397\ncpu: 75191.42460359678 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 1671781.5990566155,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1671727.6792452827 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 11864337.89999981,
            "unit": "ns/iter",
            "extra": "iterations: 60\ncpu: 11864275.64999993 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "a3f938384c0b24567b586a306c3bd957b26ea6b3",
          "message": "Print stats on learnt and minimized literals",
          "timestamp": "2026-12-26T15:35:20+01:00",
          "tree_id": "f6f136ed7b86c0a3314e8c163f30ca061f654ee4",
          "url": "https://github.com/marcluque/YASER/commit/a3f938384c0b24567b586a306c3bd957b26ea6b3"
        },
        "date": 1798295834839,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 562.1549788027095,
            "unit": "ns/iter",
            "extra": "iterations: 1249216\ncpu: 562.101241898919 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 121768.46915301422,
            "unit": "ns/iter",
            "extra": "iterations: 5738\ncpu: 121745.07825026142 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 18230347.48571461,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 18228804.285714287 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 62874.27406874304,
            "unit": "ns/iter",
            "extra": "iterations: 11114\ncpu: 62868.426938995864 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 68733.53605888785,
            "unit": "ns/iter",
            "extra": "iterations: 10053\ncpu: 68729.19456878542 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 1935240.9834710544,
            "unit": "ns/iter",
            "extra": "iterations: 363\ncpu: 1935031.9669421504 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1447296.265979386,
            "unit": "ns/iter",
            "extra": "iterations: 485\ncpu: 1447205.8948453614 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 22382334.387096826,
            "unit": "ns/iter",
            "extra": "iterations: 31\ncpu: 22380316.1935484 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 29298687.416666523,
            "unit": "ns/iter",
            "extra": "iterations: 24\ncpu: 29295991.75000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1110218.0063191135,
            "unit": "ns/iter",
            "extra": "iterations: 633\ncpu: 1109955.5671406004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 85188927.74999997,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 85164363.75000013 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 38521889.77777773,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 38513953.33333338 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 10669274.378787851,
            "unit": "ns/iter",
            "extra": "iterations: 66\ncpu: 10666883.818181816 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 67048696.000000514,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67045002.600000106 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2534768.402877697,
            "unit": "ns/iter",
            "extra": "iterations: 278\ncpu: 2534574.1618705015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 53168333.76923131,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 53164087.76923076 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 59120278.66666728,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 59114874.99999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 192144816.2499999,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 192124424.00000018 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 395927487.5000034,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 395850035.49999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1767876.6549118476,
            "unit": "ns/iter",
            "extra": "iterations: 397\ncpu: 1767742.5793450908 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1712790.8288508807,
            "unit": "ns/iter",
            "extra": "iterations: 409\ncpu: 1712649.6479217613 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3671647.7368421196,
            "unit": "ns/iter",
            "extra": "iterations: 190\ncpu: 3671225.668421036 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2630631.3333333074,
            "unit": "ns/iter",
            "extra": "iterations: 267\ncpu: 2630385.0000000037 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18686.732953486287,
            "unit": "ns/iter",
            "extra": "iterations: 37559\ncpu: 18685.25125802067 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 51488.90978559203,
            "unit": "ns/iter",
            "extra": "iterations: 13479\ncpu: 51484.265004822184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 400896.71453187417,
            "unit": "ns/iter",
            "extra": "iterations: 1741\ncpu: 400863.59965537116 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 296412.9297205735,
            "unit": "ns/iter",
            "extra": "iterations: 2362\ncpu: 296385.5275190518 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 943583.8315363965,
            "unit": "ns/iter",
            "extra": "iterations: 742\ncpu: 943492.6630727777 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3127058.439461886,
            "unit": "ns/iter",
            "extra": "iterations: 223\ncpu: 3126758.143497751 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 148407253.60000136,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 148393619.40000015 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6900.943284757673,
            "unit": "ns/iter",
            "extra": "iterations: 101560\ncpu: 6900.614454509621 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7526.804794631358,
            "unit": "ns/iter",
            "extra": "iterations: 92687\ncpu: 7526.161144497058 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 9969.179297254002,
            "unit": "ns/iter",
            "extra": "iterations: 70068\ncpu: 9968.359507906625 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 22510.50155983661,
            "unit": "ns/iter",
            "extra": "iterations: 31093\ncpu: 22508.966744926573 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 104761.45898203665,
            "unit": "ns/iter",
            "extra": "iterations: 6680\ncpu: 104750.4750000003 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 1985691.085227251,
            "unit": "ns/iter",
            "extra": "iterations: 352\ncpu: 1985545.6448863593 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 13989615.860000128,
            "unit": "ns/iter",
            "extra": "iterations: 50\ncpu: 13988262.880000092 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "f5014f022113ca9212b56a4b6ec1688149fef833",
          "message": "Remove stale VERIFY",
          "timestamp": "2026-12-26T16:10:04+01:00",
          "tree_id": "5780a276e97ea01f5257a6d9c364f9dffaca0469",
          "url": "https://github.com/marcluque/YASER/commit/f5014f022113ca9212b56a4b6ec1688149fef833"
        },
        "date": 1798297911157,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 342.1296701406179,
            "unit": "ns/iter",
            "extra": "iterations: 2057513\ncpu: 342.0029773809449 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 99907.5325791141,
            "unit": "ns/iter",
            "extra": "iterations: 6983\ncpu: 99823.64198768439 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 18806824.22857132,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 18804212.42857143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 47975.07914555477,
            "unit": "ns/iter",
            "extra": "iterations: 14606\ncpu: 47964.06339860331 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 52157.56862309352,
            "unit": "ns/iter",
            "extra": "iterations: 13494\ncpu: 52138.50540981178 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 1683910.2427883728,
            "unit": "ns/iter",
            "extra": "iterations: 416\ncpu: 1683531.0528846164 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1250634.005405241,
            "unit": "ns/iter",
            "extra": "iterations: 555\ncpu: 1250300.0756756745 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 20001950.885713477,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 20000373.99999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 26163184.555554364,
            "unit": "ns/iter",
            "extra": "iterations: 27\ncpu: 26158414.740740757 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 909886.4376623371,
            "unit": "ns/iter",
            "extra": "iterations: 770\ncpu: 909821.1532467538 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 78476772.33332382,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 78457252.33333331 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 42214664.72222346,
            "unit": "ns/iter",
            "extra": "iterations: 18\ncpu: 42200378.44444442 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 9572896.797297634,
            "unit": "ns/iter",
            "extra": "iterations: 74\ncpu: 9568895.716216216 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 78246188.12500717,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 78232002.37499984 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2156311.799999865,
            "unit": "ns/iter",
            "extra": "iterations: 335\ncpu: 2155491.023880598 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 79591309.55555338,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 79570179.66666669 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 78823445.37499364,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 78816422.00000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 211329253.33332273,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 211225271.9999995 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 412479001.99999774,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 412364757.9999989 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1474385.7266950044,
            "unit": "ns/iter",
            "extra": "iterations: 472\ncpu: 1474309.463983055 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1436284.9650923554,
            "unit": "ns/iter",
            "extra": "iterations: 487\ncpu: 1436009.318275148 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3152341.404444188,
            "unit": "ns/iter",
            "extra": "iterations: 225\ncpu: 3151584.324444438 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2331316.7557754475,
            "unit": "ns/iter",
            "extra": "iterations: 303\ncpu: 2322074.7293729363 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 15383.581485455841,
            "unit": "ns/iter",
            "extra": "iterations: 45683\ncpu: 15382.443972593746 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 41011.143593046945,
            "unit": "ns/iter",
            "extra": "iterations: 17083\ncpu: 41007.49792191077 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 316388.69792145427,
            "unit": "ns/iter",
            "extra": "iterations: 2165\ncpu: 316366.13256351 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 232434.69113251317,
            "unit": "ns/iter",
            "extra": "iterations: 3011\ncpu: 232423.1972766525 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 815497.9876266198,
            "unit": "ns/iter",
            "extra": "iterations: 889\ncpu: 815421.3712035997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 2605013.8382353624,
            "unit": "ns/iter",
            "extra": "iterations: 272\ncpu: 2604669.9705882343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 130944426.79998791,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 130932256.59999987 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6589.413437052317,
            "unit": "ns/iter",
            "extra": "iterations: 107598\ncpu: 6588.918139742382 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7014.308075629958,
            "unit": "ns/iter",
            "extra": "iterations: 98531\ncpu: 7014.226243517261 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 9204.191372238756,
            "unit": "ns/iter",
            "extra": "iterations: 63400\ncpu: 9203.395899053614 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 18141.677519052566,
            "unit": "ns/iter",
            "extra": "iterations: 38179\ncpu: 18140.01644883314 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 82669.27440539731,
            "unit": "ns/iter",
            "extra": "iterations: 8451\ncpu: 82664.47095018349 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 1790905.9794871423,
            "unit": "ns/iter",
            "extra": "iterations: 390\ncpu: 1790759.3410256414 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 12947914.163636265,
            "unit": "ns/iter",
            "extra": "iterations: 55\ncpu: 12947449.509090863 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "9877bcf2fdc1ef5f98488d98c7bf0afd30806af9",
          "message": "Add recursive learnt clause minimization",
          "timestamp": "2026-12-26T17:25:43+01:00",
          "tree_id": "effc8ca294e754a3a18aba40eaab9b64d5511ef3",
          "url": "https://github.com/marcluque/YASER/commit/9877bcf2fdc1ef5f98488d98c7bf0afd30806af9"
        },
        "date": 1798302450918,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 532.7686472410863,
            "unit": "ns/iter",
            "extra": "iterations: 1300313\ncpu: 532.7124023215949 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 123395.20160427644,
            "unit": "ns/iter",
            "extra": "iterations: 5610\ncpu: 123386.72709447415 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 20016832.212121043,
            "unit": "ns/iter",
            "extra": "iterations: 33\ncpu: 20015673.54545454 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 67407.19407863071,
            "unit": "ns/iter",
            "extra": "iterations: 10403\ncpu: 67400.30452754012 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 64837.68055813978,
            "unit": "ns/iter",
            "extra": "iterations: 10750\ncpu: 64834.95404651159 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2025244.4144927615,
            "unit": "ns/iter",
            "extra": "iterations: 345\ncpu: 2025047.0231884061 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1525841.602197808,
            "unit": "ns/iter",
            "extra": "iterations: 455\ncpu: 1525592.6857142863 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 69308791.69999997,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 69307006.49999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 32577514.238095686,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 32575539.6190476 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1152690.577302624,
            "unit": "ns/iter",
            "extra": "iterations: 608\ncpu: 1152398.8388157906 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 59163658.16666651,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 59149421.91666675 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 64027684.9090898,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 64015608.272727184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 9616903.219178122,
            "unit": "ns/iter",
            "extra": "iterations: 73\ncpu: 9614423.013698613 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 110076947.8333324,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 110062599.50000025 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2594953.375000016,
            "unit": "ns/iter",
            "extra": "iterations: 272\ncpu: 2594731.3749999986 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 218390033.00000095,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 218357112.33333358 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 98436090.71428514,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 98416986.99999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 145367960.60000086,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 145331822.80000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 151524356.20000234,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151489201.40000042 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1508160.7952586212,
            "unit": "ns/iter",
            "extra": "iterations: 464\ncpu: 1507798.140086208 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1814478.795336779,
            "unit": "ns/iter",
            "extra": "iterations: 386\ncpu: 1814097.5233160579 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 5225358.865671593,
            "unit": "ns/iter",
            "extra": "iterations: 134\ncpu: 5224801.186567184 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2737434.9609374795,
            "unit": "ns/iter",
            "extra": "iterations: 256\ncpu: 2737045.667968757 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 18903.507033540543,
            "unit": "ns/iter",
            "extra": "iterations: 37179\ncpu: 18900.080986578403 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 52317.405132425534,
            "unit": "ns/iter",
            "extra": "iterations: 13366\ncpu: 52307.384782283334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 407506.1737362,
            "unit": "ns/iter",
            "extra": "iterations: 1721\ncpu: 407430.89018012705 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 325690.8895104891,
            "unit": "ns/iter",
            "extra": "iterations: 2145\ncpu: 325607.7608391609 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 963450.5117241455,
            "unit": "ns/iter",
            "extra": "iterations: 725\ncpu: 963395.4165517255 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3408256.2058823607,
            "unit": "ns/iter",
            "extra": "iterations: 204\ncpu: 3407726.754901961 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 202152628.66666707,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 202146495.3333343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 6874.281060242038,
            "unit": "ns/iter",
            "extra": "iterations: 101939\ncpu: 6873.453683084997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 7532.772798657558,
            "unit": "ns/iter",
            "extra": "iterations: 92966\ncpu: 7531.950121549829 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 10014.411886563208,
            "unit": "ns/iter",
            "extra": "iterations: 69995\ncpu: 10013.420487177633 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 24017.756405828753,
            "unit": "ns/iter",
            "extra": "iterations: 28958\ncpu: 24014.388251951026 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 112507.96979919574,
            "unit": "ns/iter",
            "extra": "iterations: 6225\ncpu: 112496.46056224877 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2090552.656716439,
            "unit": "ns/iter",
            "extra": "iterations: 335\ncpu: 2090359.3880596922 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 13827578.666666739,
            "unit": "ns/iter",
            "extra": "iterations: 51\ncpu: 13826738.156862726 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "dae2c03687d87c0d9f46a1c35e4f8d15acff2648",
          "message": "Fix division by zero in stats",
          "timestamp": "2026-12-26T17:40:04+01:00",
          "tree_id": "1774c5dc128e99b0a99d0593f7690e534f1351b2",
          "url": "https://github.com/marcluque/YASER/commit/dae2c03687d87c0d9f46a1c35e4f8d15acff2648"
        },
        "date": 1798303316952,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 418.45138471928675,
            "unit": "ns/iter",
            "extra": "iterations: 1682146\ncpu: 418.36305469323116 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 110239.43379212279,
            "unit": "ns/iter",
            "extra": "iterations: 6321\ncpu: 110235.35817117545 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 18310925.111110676,
            "unit": "ns/iter",
            "extra": "iterations: 36\ncpu: 18310078.69444444 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 92453.22910547357,
            "unit": "ns/iter",
            "extra": "iterations: 7490\ncpu: 92445.13524699597 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 88326.09240246506,
            "unit": "ns/iter",
            "extra": "iterations: 7792\ncpu: 88318.7868326489 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2072033.7307692785,
            "unit": "ns/iter",
            "extra": "iterations: 338\ncpu: 2071846.8136094667 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1558415.434298476,
            "unit": "ns/iter",
            "extra": "iterations: 449\ncpu: 1558286.726057907 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 74127662.44444431,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 74123442.33333339 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 33177439.38095234,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 33174622.190476187 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1206919.3034482521,
            "unit": "ns/iter",
            "extra": "iterations: 580\ncpu: 1206865.1396551724 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 63549852.90909099,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 63543157.63636365 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 67564502.39999765,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 67558334.8 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 9794334.112675995,
            "unit": "ns/iter",
            "extra": "iterations: 71\ncpu: 9793467.25352112 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 111703456.3333353,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 111689249.83333343 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 2818150.0201612846,
            "unit": "ns/iter",
            "extra": "iterations: 248\ncpu: 2817824.032258061 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 213696069.33332837,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 213682864.66666695 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 101684511.2857173,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 101674749.28571428 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 151877863.40000004,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 151861099.79999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 160199578.00000384,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 160182423.24999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1487897.7452229185,
            "unit": "ns/iter",
            "extra": "iterations: 471\ncpu: 1487781.1847133753 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1797185.4858612411,
            "unit": "ns/iter",
            "extra": "iterations: 389\ncpu: 1797075.4575835532 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 5206884.7014923915,
            "unit": "ns/iter",
            "extra": "iterations: 134\ncpu: 5206751.992537322 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 2744233.4588235607,
            "unit": "ns/iter",
            "extra": "iterations: 255\ncpu: 2744129.200000001 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 13560.865536767305,
            "unit": "ns/iter",
            "extra": "iterations: 51568\ncpu: 13560.582512410845 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 47374.4527775887,
            "unit": "ns/iter",
            "extra": "iterations: 14707\ncpu: 47371.34949343855 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 449536.8587026371,
            "unit": "ns/iter",
            "extra": "iterations: 1557\ncpu: 449495.73603082966 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 391638.5865921913,
            "unit": "ns/iter",
            "extra": "iterations: 1790\ncpu: 391617.0268156415 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 992499.6827194792,
            "unit": "ns/iter",
            "extra": "iterations: 706\ncpu: 992425.2025495748 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 3431537.527093532,
            "unit": "ns/iter",
            "extra": "iterations: 203\ncpu: 3431312.5467980243 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 194395599.00000346,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 194382358.2500004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2409.0051430666726,
            "unit": "ns/iter",
            "extra": "iterations: 286405\ncpu: 2408.8497651926536 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 3101.84371042741,
            "unit": "ns/iter",
            "extra": "iterations: 225850\ncpu: 3101.6340491476612 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5350.797525782576,
            "unit": "ns/iter",
            "extra": "iterations: 130708\ncpu: 5350.660992441174 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 17579.27706120346,
            "unit": "ns/iter",
            "extra": "iterations: 39540\ncpu: 17578.8713201821 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 223108.0678131014,
            "unit": "ns/iter",
            "extra": "iterations: 3082\ncpu: 223100.81570408755 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2157603.5230770265,
            "unit": "ns/iter",
            "extra": "iterations: 325\ncpu: 2157556.9692307594 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 14499486.395833353,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14498142.979166554 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "f34bce22c082dde07b53dd9d84c2cc1e29660573",
          "message": "Move comment and fix comparison of signed/unsigned",
          "timestamp": "2026-12-26T22:34:05+01:00",
          "tree_id": "cc15f5de34c43791dc8d013ca6e111b787346bd4",
          "url": "https://github.com/marcluque/YASER/commit/f34bce22c082dde07b53dd9d84c2cc1e29660573"
        },
        "date": 1798320953349,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 617.2032723637756,
            "unit": "ns/iter",
            "extra": "iterations: 1126464\ncpu: 617.184792412363 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 173582.8993140602,
            "unit": "ns/iter",
            "extra": "iterations: 4082\ncpu: 173574.73272905435 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 25940494.80769255,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 25939628.84615385 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 89864.07964943878,
            "unit": "ns/iter",
            "extra": "iterations: 7759\ncpu: 89857.97216136099 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 86056.80262351323,
            "unit": "ns/iter",
            "extra": "iterations: 8157\ncpu: 86051.07061419643 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2353759.7591973087,
            "unit": "ns/iter",
            "extra": "iterations: 299\ncpu: 2353281.1973244143 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1771659.8126582275,
            "unit": "ns/iter",
            "extra": "iterations: 395\ncpu: 1771321.4227848102 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 80372437.33333336,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 80357815.2222223 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 42711653.2499987,
            "unit": "ns/iter",
            "extra": "iterations: 16\ncpu: 42701973.56250005 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1511758.59913793,
            "unit": "ns/iter",
            "extra": "iterations: 464\ncpu: 1511467.6228448276 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 80367003.88889055,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 80363489.33333334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 88802303.00000136,
            "unit": "ns/iter",
            "extra": "iterations: 8\ncpu: 88797821.24999979 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 13296612.547169968,
            "unit": "ns/iter",
            "extra": "iterations: 53\ncpu: 13291860.735849056 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 136371167.60000366,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 136354665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3364505.1238095006,
            "unit": "ns/iter",
            "extra": "iterations: 210\ncpu: 3363691.2238095244 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 351975268.9999933,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 351911487.9999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 167186054.7500046,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 167163212.99999982 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 213493046.00000587,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 213460909.99999964 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 228829491.99999794,
            "unit": "ns/iter",
            "extra": "iterations: 3\ncpu: 228802289.6666663 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1824528.0861618877,
            "unit": "ns/iter",
            "extra": "iterations: 383\ncpu: 1824392.1618798904 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 2212823.3619047664,
            "unit": "ns/iter",
            "extra": "iterations: 315\ncpu: 2212803.904761901 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 6498576.422018232,
            "unit": "ns/iter",
            "extra": "iterations: 109\ncpu: 6497911.880733959 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3584963.3282050663,
            "unit": "ns/iter",
            "extra": "iterations: 195\ncpu: 3584870.466666665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 23551.531403402783,
            "unit": "ns/iter",
            "extra": "iterations: 29742\ncpu: 23550.480801560065 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 69846.6707794152,
            "unit": "ns/iter",
            "extra": "iterations: 9969\ncpu: 69840.18096097886 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 562395.8659711023,
            "unit": "ns/iter",
            "extra": "iterations: 1246\ncpu: 562346.8571428572 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 470782.70189702173,
            "unit": "ns/iter",
            "extra": "iterations: 1476\ncpu: 470742.62601626146 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1246269.835106371,
            "unit": "ns/iter",
            "extra": "iterations: 564\ncpu: 1246139.340425532 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 4579257.230263142,
            "unit": "ns/iter",
            "extra": "iterations: 152\ncpu: 4578862.37499999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 285512890.0000068,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 285473740.9999988 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 7748.813251414447,
            "unit": "ns/iter",
            "extra": "iterations: 90496\ncpu: 7748.257248939167 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 8601.716157740666,
            "unit": "ns/iter",
            "extra": "iterations: 81577\ncpu: 8601.13734263335 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 12090.490750177092,
            "unit": "ns/iter",
            "extra": "iterations: 57893\ncpu: 12089.977976612045 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 29931.853572341075,
            "unit": "ns/iter",
            "extra": "iterations: 23486\ncpu: 29931.01911777233 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 238514.58813501176,
            "unit": "ns/iter",
            "extra": "iterations: 2933\ncpu: 238502.9474940333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2397200.1130137066,
            "unit": "ns/iter",
            "extra": "iterations: 292\ncpu: 2397137.2123287665 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 15838203.772726832,
            "unit": "ns/iter",
            "extra": "iterations: 44\ncpu: 15836866.090909071 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "2fa934e087ca7b59ab63ebe1c7d8206797636fb5",
          "message": "Introduce removal of equivalent literals",
          "timestamp": "2026-12-28T19:13:04+01:00",
          "tree_id": "1b9f93f938c897a60fb467538622960e4b23ebfc",
          "url": "https://github.com/marcluque/YASER/commit/2fa934e087ca7b59ab63ebe1c7d8206797636fb5"
        },
        "date": 1798481706981,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 643.4621405870313,
            "unit": "ns/iter",
            "extra": "iterations: 1095606\ncpu: 643.4286038959261 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 150758.72469108363,
            "unit": "ns/iter",
            "extra": "iterations: 4613\ncpu: 150736.0147409495 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 22097090.833333746,
            "unit": "ns/iter",
            "extra": "iterations: 30\ncpu: 22096087.833333336 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 93660.18915974403,
            "unit": "ns/iter",
            "extra": "iterations: 7343\ncpu: 93657.9512460847 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 90459.74083769953,
            "unit": "ns/iter",
            "extra": "iterations: 7640\ncpu: 90457.96217277482 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2071873.3115726812,
            "unit": "ns/iter",
            "extra": "iterations: 337\ncpu: 2071817.7270029667 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1555130.0556792757,
            "unit": "ns/iter",
            "extra": "iterations: 449\ncpu: 1555086.8864142548 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 74227176.77777907,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 74213785.3333333 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 19836262.514286317,
            "unit": "ns/iter",
            "extra": "iterations: 35\ncpu: 19832896.285714287 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1240692.7791520078,
            "unit": "ns/iter",
            "extra": "iterations: 566\ncpu: 1240472.0424028256 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 51614394.769230254,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 51605240.07692306 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 72236804.59999855,
            "unit": "ns/iter",
            "extra": "iterations: 10\ncpu: 72234984.80000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 8444955.421686497,
            "unit": "ns/iter",
            "extra": "iterations: 83\ncpu: 8443757.37349397 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 75799477.99999648,
            "unit": "ns/iter",
            "extra": "iterations: 9\ncpu: 75784562.44444433 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 3080751.307017362,
            "unit": "ns/iter",
            "extra": "iterations: 228\ncpu: 3080246.5964912334 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 117221848.16665997,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 117165620.83333345 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 149750002.60000116,
            "unit": "ns/iter",
            "extra": "iterations: 5\ncpu: 149715641.39999992 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 314667322.99998057,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 314539375.4999999 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 186355699.25000083,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 186350538.99999976 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 1283454.7977941716,
            "unit": "ns/iter",
            "extra": "iterations: 544\ncpu: 1283400.7702205866 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1897992.9051490186,
            "unit": "ns/iter",
            "extra": "iterations: 369\ncpu: 1897930.5474254808 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 3611309.6649485896,
            "unit": "ns/iter",
            "extra": "iterations: 194\ncpu: 3611142.737113406 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3056844.895196397,
            "unit": "ns/iter",
            "extra": "iterations: 229\ncpu: 3056792.7379912627 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 15222.994941160834,
            "unit": "ns/iter",
            "extra": "iterations: 46058\ncpu: 15222.515675886918 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 53159.85316764563,
            "unit": "ns/iter",
            "extra": "iterations: 13117\ncpu: 53153.60242433474 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 473478.51150202926,
            "unit": "ns/iter",
            "extra": "iterations: 1478\ncpu: 473463.959404603 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 465792.6338215697,
            "unit": "ns/iter",
            "extra": "iterations: 1502\ncpu: 465781.9973368824 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1522819.9651416927,
            "unit": "ns/iter",
            "extra": "iterations: 459\ncpu: 1522751.1525054453 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 27129011.15384625,
            "unit": "ns/iter",
            "extra": "iterations: 26\ncpu: 27128318.26923065 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 57668036.99999911,
            "unit": "ns/iter",
            "extra": "iterations: 12\ncpu: 57663468.58333341 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 2607.1872966409223,
            "unit": "ns/iter",
            "extra": "iterations: 268921\ncpu: 2607.0229063553975 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 2827.015109646015,
            "unit": "ns/iter",
            "extra": "iterations: 247524\ncpu: 2826.8438131251805 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 5888.443433095658,
            "unit": "ns/iter",
            "extra": "iterations: 118983\ncpu: 5887.983585890409 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 18204.992533818746,
            "unit": "ns/iter",
            "extra": "iterations: 38440\ncpu: 18204.184079084207 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 226337.74113009183,
            "unit": "ns/iter",
            "extra": "iterations: 3044\ncpu: 226321.9113009206 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 2165309.780185705,
            "unit": "ns/iter",
            "extra": "iterations: 323\ncpu: 2165194.721362236 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 14556706.499999924,
            "unit": "ns/iter",
            "extra": "iterations: 48\ncpu: 14555688.52083333 ns\nthreads: 1"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "committer": {
            "email": "marc.luque@outlook.com",
            "name": "Marc Luqué",
            "username": "marcluque"
          },
          "distinct": true,
          "id": "49316f19298d8d8b54f3f936e96e3a8df3005a15",
          "message": "Only push variables onto the next variable heap that are not replaced (and have been seen)",
          "timestamp": "2026-12-28T21:45:11+01:00",
          "tree_id": "0eb69f8a4c0370fce03082f2e757d45cbdae1c67",
          "url": "https://github.com/marcluque/YASER/commit/49316f19298d8d8b54f3f936e96e3a8df3005a15"
        },
        "date": 1798490824204,
        "tool": "googlecpp",
        "benches": [
          {
            "name": "BM_ParseFormula/formula_35_bytes",
            "value": 871.3192830804053,
            "unit": "ns/iter",
            "extra": "iterations: 787815\ncpu: 871.300386512062 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_54741_bytes",
            "value": 205786.17848699694,
            "unit": "ns/iter",
            "extra": "iterations: 3384\ncpu: 205682.81176122936 ns\nthreads: 1"
          },
          {
            "name": "BM_ParseFormula/formula_6938400_bytes",
            "value": 31625413.095238198,
            "unit": "ns/iter",
            "extra": "iterations: 21\ncpu: 31623857.428571433 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_50vars_218clauses",
            "value": 109688.09521568578,
            "unit": "ns/iter",
            "extra": "iterations: 6375\ncpu: 109677.90478431374 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_50vars_218clauses",
            "value": 111215.11405877498,
            "unit": "ns/iter",
            "extra": "iterations: 6295\ncpu: 111209.21969817308 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_100vars_430clauses",
            "value": 2431736.500000022,
            "unit": "ns/iter",
            "extra": "iterations: 288\ncpu: 2431527.263888887 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_unsat_100vars_430clauses",
            "value": 1656461.6556603594,
            "unit": "ns/iter",
            "extra": "iterations: 424\ncpu: 1656346.9056603773 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/uniform_random_3_sat_250vars_1065clauses",
            "value": 682283279.0000036,
            "unit": "ns/iter",
            "extra": "iterations: 1\ncpu: 682219641.0000006 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_1_sat_9685vars_55870clauses",
            "value": 55135645.15384618,
            "unit": "ns/iter",
            "extra": "iterations: 13\ncpu: 55131638.84615381 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_2_sat_2810vars_11683clauses",
            "value": 1423777.0020366793,
            "unit": "ns/iter",
            "extra": "iterations: 491\ncpu: 1423699.4358452156 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_3_sat_14930vars_72106clauses",
            "value": 65700514.727272324,
            "unit": "ns/iter",
            "extra": "iterations: 11\ncpu: 65690387.8181818 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_4_sat_28161vars_139716clauses",
            "value": 110450518.1666653,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 110440382.66666658 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_5_sat_9396vars_41207clauses",
            "value": 13223691.615384707,
            "unit": "ns/iter",
            "extra": "iterations: 52\ncpu: 13218094.807692332 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_6_sat_51639vars_368352clauses",
            "value": 109685300.33333461,
            "unit": "ns/iter",
            "extra": "iterations: 6\ncpu: 109677181.4999998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_7_sat_8710vars_39774clauses",
            "value": 4009905.4457143014,
            "unit": "ns/iter",
            "extra": "iterations: 175\ncpu: 4009813.9314285778 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_8_sat_58074vars_294821clauses",
            "value": 93107202.14285848,
            "unit": "ns/iter",
            "extra": "iterations: 7\ncpu: 93101611.42857154 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_galileo_9_sat_63624vars_326999clauses",
            "value": 363663923.499999,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 363655256.5000004 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_10_sat_59056vars_323700clauses",
            "value": 404112743.5000007,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 404099995.0000002 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/bmc_ibm_11_sat_32109vars_150027clauses",
            "value": 368274225.0000004,
            "unit": "ns/iter",
            "extra": "iterations: 2\ncpu: 368229109.9999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_a_sat_828vars_6718clauses",
            "value": 2442676.860627191,
            "unit": "ns/iter",
            "extra": "iterations: 287\ncpu: 2442481.5818815306 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_b_sat_843vars_7301clauses",
            "value": 1112413.6041335508,
            "unit": "ns/iter",
            "extra": "iterations: 629\ncpu: 1112319.0667726556 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_c_sat_1141vars_10719clauses",
            "value": 2718439.645914407,
            "unit": "ns/iter",
            "extra": "iterations: 257\ncpu: 2718340.1595330643 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/logistics_d_sat_4713vars_21991clauses",
            "value": 3764545.9354838673,
            "unit": "ns/iter",
            "extra": "iterations: 186\ncpu: 3764179.3172042947 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_anomaly_sat_48vars_261clauses",
            "value": 19709.889920987964,
            "unit": "ns/iter",
            "extra": "iterations: 35311\ncpu: 19708.627651440023 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_medium_sat_116vars_953clauses",
            "value": 69361.62701314125,
            "unit": "ns/iter",
            "extra": "iterations: 10121\ncpu: 69359.53472976998 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_huge_sat_459vars_7054clauses",
            "value": 568267.0873786455,
            "unit": "ns/iter",
            "extra": "iterations: 1236\ncpu: 568221.5995145639 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_a_sat_459vars_4675clauses",
            "value": 430430.6904615312,
            "unit": "ns/iter",
            "extra": "iterations: 1625\ncpu: 430412.0756923059 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_b_sat_1087vars_13772clauses",
            "value": 1749253.518703231,
            "unit": "ns/iter",
            "extra": "iterations: 401\ncpu: 1749122.6209476336 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_c_sat_3016vars_50457clauses",
            "value": 35725245.40000046,
            "unit": "ns/iter",
            "extra": "iterations: 20\ncpu: 35723976.250000075 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/blocksworld_bw_large_d_sat_6325vars_131973clauses",
            "value": 194990356.24999905,
            "unit": "ns/iter",
            "extra": "iterations: 4\ncpu: 194969756.99999997 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_1_2vars_3clauses",
            "value": 3993.315018126772,
            "unit": "ns/iter",
            "extra": "iterations: 175155\ncpu: 3993.220193542856 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_2_6vars_9clauses",
            "value": 4051.108832314557,
            "unit": "ns/iter",
            "extra": "iterations: 172752\ncpu: 4050.890143095311 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_3_12vars_22clauses",
            "value": 8034.137386101579,
            "unit": "ns/iter",
            "extra": "iterations: 87578\ncpu: 8033.745118637102 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_4_20vars_45clauses",
            "value": 23793.115625953753,
            "unit": "ns/iter",
            "extra": "iterations: 29483\ncpu: 23791.297357799405 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_5_30vars_81clauses",
            "value": 270428.8256172798,
            "unit": "ns/iter",
            "extra": "iterations: 2592\ncpu: 270417.39236111357 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_6_42vars_133clauses",
            "value": 1787979.4885496243,
            "unit": "ns/iter",
            "extra": "iterations: 393\ncpu: 1787857.2671755815 ns\nthreads: 1"
          },
          {
            "name": "BM_DPLL/pigeon_hole_7_56vars_204clauses",
            "value": 13564834.211538441,
            "unit": "ns/iter",
            "extra": "iterations: 52\ncpu: 13564672.192307724 ns\nthreads: 1"
          }
        ]
      }
    ]
  }
}