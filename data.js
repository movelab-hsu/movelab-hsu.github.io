// 구글 애널리틱스 측정 ID. 예: 'G-XXXXXXXXXX'. 비워 두면 꺼진다.
const GA='G-FD3LT07LE7';
// 과제 일정 (2025.09부터 54개월)
const P=[['Physical AI 활용을 위한 전동기 MPINN 개발','교내 학술연구과제, 한성대학교, 연구책임자',12,12,'2026.09 ~ 2027.08'],['수소 연료전지 시스템 기반 모빌리티 요소 기술 연구','신임교원 연구지원사업, 한성대학교, 연구책임자',0,18,'2025.09 ~ 2027.02'],['친환경 선박용 전력변환 시스템의 변압기 설계 기술 개발','교내 학술연구과제, 한성대학교, 연구책임자',0,24,'2025.09 ~ 2027.08'],['이동약자의 이동 편의성 혁신을 위한 모빌리티 동행랩','서울시 앵커사업, 서울시 및 교육부, 공동연구원',0,54,'2025.09 ~ 2030.02',1,'이동약자를 위한 웨어러블 로봇, 자율주행차 실증']];
// 논문: 새 논문은 맨 위에 한 줄 추가. [연도, 제목, 저자, 저널 정보, 사분위, DOI]
const D=[
[2026,'Mathematical FCEV System Modeling for Energy-Consumption-Oriented Optimal Design of an Ultra-High-Speed Air Compressor Motor','Dong-Min Kim*','Mathematics, 14(19), 1-21',1,'10.3390/math14193552'],
[2026,'Driving Condition-Based Design and Performance Analysis of Wound-Field Synchronous Motor in Electric Vehicles','Dong-Min Kim, Min-Ro Park*','International Journal of Automotive Technology, 27(1), 33-44',3,'10.1007/s12239-025-00270-4'],
[2025,'Vibration Reduction of PMSMs by Four-layer Winding: Mathematical Modeling and Experimental Validation','Young-Hoon Jung, Dong-Min Kim†, Kyoung-Soo Cha, Soo-Hwan Park*, Min-Ro Park*','Mathematics, 13(10), 1-19',1,'10.3390/math13101603'],
[2025,'Multiobjective Optimization of Two-Motor and Two-Speed System for Electric Vehicles Considering Motor Characteristics','Kihan Kwon, Dong-Min Kim†, Kyoung-Soo Cha, Junhyeong Jo, Myung-Seop Lim, Seungjae Min*','IEEE Transactions on Transportation Electrification, 11(1), 2076-2087',1,'10.1109/TTE.2024.3416173'],
[2024,'Deep neural network-based modeling and optimization methodology of fuel cell electric vehicles considering power sources and electric motors','Dong-Min Kim, Kihan Kwon, Kyoung-Soo Cha, Seungjae Min, Myung-Seop Lim*','Journal of Power Sources, 603, 1-10',1,'10.1016/j.jpowsour.2024.234401'],
[2023,'Analytical temperature estimation process of the air supply system of the proton exchange membrane fuel cell stack in fuel cell electric vehicles','Dong-Min Kim, Jun-Woo Chin, Jae-Hyun Kim, Myung-Seop Lim*','Energy, 283, 1-14',1,'10.1016/j.energy.2023.129053'],
[2023,'Speed Response Improvement Design of Electric Motor for Vehicle Electrification Based on Electro-Mechanical Analytic Model','Dong-Min Kim, Myung-Seop Lim*','IEEE Access, 11, 38578-38588',2,'10.1109/ACCESS.2023.3268103'],
[2022,'Sizing and optimization process of hybrid electric propulsion system for heavy-duty vehicle based on Gaussian process modeling considering traction motor characteristics','Dong-Min Kim, Soo-Gyung Lee, Dae-Kee Kim, Min-Ro Park, Myung-Seop Lim*','Renewable & Sustainable Energy Reviews, 161, 1-12',1,'10.1016/j.rser.2022.112286'],
[2022,'High energy efficiency oriented-control and design of WFSM based on driving condition of electric vehicle','Min-Ro Park, Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim*','Mechatronics, 81, 1-18',2,'10.1016/j.mechatronics.2021.102696'],
[2022,'Kriging Surrogate Model-Based Design of an Ultra-High-Speed Surface-Mounted Permanent-Magnet Synchronous Motor Considering Stator Iron Loss and Rotor Eddy Current Loss','So-Yeon Im, Soo-Gyung Lee, Dong-Min Kim, Gu Xu, Sun-Yong Shin, Myung-Seop Lim*','IEEE Transactions on Magnetics, 58(2), 1-5',3,'10.1109/TMAG.2021.3080119'],
[2022,'Torque Ripple Reduction of BLDC Traction Motor of Electric Wheelchair for Ride Comfort Improvement','Dae-Kee Kim, Dong-Min Kim, Jin-Cheol Park, Soo-Gyung Lee, Jihyung Yoo, Myung-Seop Lim*','Journal of Electrical Engineering & Technology, 17(1), 351-360',4,'10.1007/s42835-021-00875-6'],
[2021,'Design of Ultra-High-Speed Motor for FCEV Air Compressor Considering Mechanical Properties of Rotor Materials','Jae-Hyun Kim, Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim*','IEEE Transactions on Energy Conversion, 36(4), 2850-2860',1,'10.1109/TEC.2021.3062646'],
[2021,'Temperature Estimation Using Lumped-Parameter Thermal Network with Piecewise Stator-Housing Modules for Fault-Tolerant Brake Systems in Highly Automated Driving Vehicles','Baik-Kee Song, Jun-Woo Chin, Dong-Min Kim, Kyu-Yun Hwang, Myung-Seop Lim*','IEEE Transactions on Intelligent Transportation Systems, 22(9), 5819-5832',1,'10.1109/TITS.2021.3091621'],
[2021,'Estimation Method for Rotor Eddy Current Loss in Ultrahigh-Speed Surface-Mounted Permanent Magnet Synchronous Motor','Dong-Min Kim, Jae-Hyun Kim, Soo-Gyung Lee, Min-Ro Park, Geun-Ho Lee, Myung-Seop Lim*','IEEE Transactions on Magnetics, 57(2), 1-5',3,'10.1109/TMAG.2020.3030684'],
[2021,'Investigation of AC Resistance on Winding Conductors in Slot According to Strands Configuration','Jun-Woo Chin, Kyoung-Soo Cha, Jin-Cheol Park, Dong-Min Kim, Jung-Pyo Hong, Myung-Seop Lim*','IEEE Transactions on Industry Applications, 57(1), 316-326',1,'10.1109/TIA.2020.3033815'],
[2020,'Design of Traction Motor for Mitigating Energy Consumption of Light Electric Vehicle Considering Material Properties and Drive Cycles','Dong-Min Kim, Young-Hoon Jung, Kyoung-Soo Cha, Myung-Seop Lim*','International Journal of Automotive Technology, 21(6), 1391-1399',4,'10.1007/S12239-020-0131-7'],
[2020,'Load Noise Prediction of High-Voltage Transformers by Equation Applying 3-D EMCN','Dae-Kee Kim, Jun-Yeol Ryu, Dong-Min Kim, Do-Jin Kim, Myung-Seop Lim*','IEEE Access, 8, 130669-130677',1,'10.1109/ACCESS.2020.3009397'],
[2020,'Wound field synchronous motor with hybrid circuit for neighborhood electric vehicle traction improving fuel economy','Kyoung-Soo Cha, Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim*','Applied Energy, 263, 1-13',1,'10.1016/j.apenergy.2020.114618'],
[2019,'Performance prediction of surface-mounted permanent magnet synchronous motor based on ring specimen test result','Dong-Min Kim, Jun-Woo Chin, Jung-Pyo Hong, Myung-Seop Lim*','IET Electric Power Applications, 13(9), 1280-1286',2,'10.1049/iet-epa.2018.5382'],
[2019,'Framework Development of Series Hybrid Powertrain Design for Heavy-Duty Vehicle Considering Driving Conditions','Dong-Min Kim, Peter Benoliel, Dae-Kee Kim, Tae Hee Lee, Jae Wan Park*, Jung-Pyo Hong','IEEE Transactions on Vehicular Technology, 68(7), 6468-6480',1,'10.1109/TVT.2019.2914868'],
[2017,'Design of ferrite magnet CFSM to improve speed response of EPS system','Myung-Seop Lim, Dong-Min Kim, Jung-Pyo Hong*','International Journal of Automotive Technology, 18(3), 499-504',3,'10.1007/s12239-017-0049-x']];
// 연구실 자료. 새 항목은 각 목록의 맨 위에 한 줄 추가하면 홈페이지에 바로 나온다.
// 끝난 과제: [제목, 영문, 시작, 끝, 지원 기관, 역할, 맡은 일]
const DONE=[
['로터세일 제어기 플랫폼 구축 및 실증 지원','Rotor Sail Controller Platform Development and Demonstration','2025.02','2025.12','선박해양플랜트연구소','공동연구원','로터세일 시제품의 전자기 성능 검증, 제어기용 전자기 파라미터 맵 작성'],
['전동화시스템 통합 효율 해석 기반 전기차 구동시스템 최적화 기술 개발','Development of Optimization Method for EV Drive Systems Based on Integrated Powertrain Efficiency Analysis of Electric Powertrain Systems','2024.03','2025.04','현대자동차','공동연구원','여러 종류의 전기차 구동모터를 위한 딥러닝 기반 효율맵 해석 프로그램 개발'],
['해상 무인 이동체용 연료전지시스템의 에너지변환 및 제어 장치 개발','Development of Energy Conversion and Control Devices of Fuel Cell Systems for Unmanned Maritime Vehicles','2024.04','2024.12','(주)지엔이피에스','공동연구원','변압기와 리액터의 전자기 설계 및 해석'],
['풍력 보조 추진시스템용 로터세일 제어기 시제품 제작','Prototyping of Rotor Sail Controller for Wind Power-Assisted Propulsion Systems','2024.09','2024.11','선박해양플랜트연구소','공동연구원','제어기 보상을 위한 자기베어링의 전자기 파라미터 계산'],
['선박용 전기추진시스템 시뮬레이션 고도화를 위한 동적 제어 알고리즘 개발','Development of Dynamic Control Algorithm for Advanced Simulation of Electric Propulsion System for Ships','2024.04','2024.07','선박해양플랜트연구소','공동연구원','전기추진시스템용 전동기의 MATLAB Simulink 모델 개발'],
['로터세일 제어기 상세설계 및 시뮬레이션 분석','Detailed Design and Simulation Analysis of Rotor Sail Controller','2024.04','2024.07','선박해양플랜트연구소','공동연구원','전동기와 자기베어링의 전자기 해석 및 개선 설계'],
['EV구동모터 초고속화를 위한 이중 고정자형 모터 개발','Development of Dual Stator Motor for Ultra-High-Speed EV Traction Motor','2023.03','2024.05','현대자동차','연구책임자'],
['모터 효율 예측을 위한 파라미터 추출 및 딥러닝 기반 대체 모델 개발','Calculation of Parameters and Development of Deep Learning-Based Surrogate Model for Prediction of Motor Efficiency','2023.04','2024.04','현대자동차','연구책임자'],
['기술개발과제, 광주전남지역혁신플랫폼 미래형운송기기육성사업','Technology Development Project, Future Mobility Fostering Project of Gwangju Jeonnam Regional Innovation Platform','2023.07','2024.01','한국연구재단','연구책임자'],
['로터세일 구동부 제어 알고리즘 및 제어기 설계','Design of Control Algorithm and Controller for Rotor Sail Driver','2023.10','2023.11','선박해양플랜트연구소','공동연구원','전동기와 자기베어링의 전자기 해석'],
['딥러닝 기반 구동모터 효율 예측 방법론 기술자문','Technical Advice on Methodology of Efficiency Map Estimation for Traction Motor Based on Deep Learning','2022.05','2022.12','현대자동차','연구책임자'],
['광주첨단 스마트제조 고급인력 양성사업','Advanced Manpower Fostering Program for Gwangju-Cheomdan Smart Manufacturing','2021.07','2022.12','한국산업단지공단','공동연구원'],
['전달 함수를 고려한 EPS용 모터의 전기-기계적 응답성 향상 설계','Electro-Mechanical Response Characteristics Improvement Design of EPS Motor Considering Transfer Function','2021.05','2022.02','호남대학교 (교내 학술연구과제)','연구책임자'],
['기업지원 프로그램, 전력기반차 전기구동시스템 부품 산업 육성사업','Corporate Assistance Program, Core Parts Industry Fostering Program for e-Drive System of Electric Power Based Vehicles','2021.09','2021.12','한국자동차연구원','연구책임자']];
// 국내 저널: [연도, 제목, 저자, 저널 정보, '', DOI]
const KJ=[
[2026,'모터 및 인버터 효율기반 전기차용 2모터 2단변속 파워트레인 시스템 최적화','김동민, 이정환, 권기한*','한국산업융합학회논문집, 29(1), 267-277','','10.21289/KSIC.2026.29.1.267'],
[2021,'주행사이클과 재질 특성을 고려한 구동모터의 사이즈에 따른 경량 전기차의 전비 분석','김동민, 김대기, 임명섭*','한국자기학회지, 31(3), 131-137','','10.4283/JKMS.2021.31.3.131'],
[2016,'RSM을 이용한 CVVT용 전동기 코깅토크 저감 설계','김재의, 김동민, 박수환, 홍정표*','전기학회논문지, 65(12), 2183-2188','','10.5370/KIEE.2016.65.12.2183'],
[2016,'주행 사이클을 고려한 IPMSM의 효율 및 출력 밀도 개선으로 경량 전기 자동차의 주행거리 연장','김동민, 정영훈, 임명섭, 심재한, 홍정표*','전기학회논문지, 65(12), 2197-2210','','10.5370/KIEE.2016.65.12.2197']];
// 국제 학술대회: [연도, 제목, 저자, 학술대회]
const IC=[
[2025,'Rotor Design Process of Ultra-High-Speed Permanent Magnet Synchronous Motor Considering Rotor Interference Fit Tolerance','Jae-Hyun Kim, Dong-Min Kim*','Joint Conference MMM-INTERMAG 2025, 2025.01'],
[2021,'Kriging Surrogate Model-Based Design of Ultra-High-Speed Surface-Mounted Permanent Magnet Synchronous Motor Considering Stator Iron Loss and Rotor Eddy Current Loss','So-Yeon Im, Soo-Gyung Lee, Dong-Min Kim, Xu Gu, Sun-Yong Shin, Myung-Seop Lim*','INTERMAG 2021, 2021.04'],
[2020,'Electromagnetic-Thermal Coupled Characteristic Analysis of PMSM considering Rapid Temperature Rise under High-Load condition','Jun-Woo Chin, Jun-Yeol Ryu, Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim*','CEFC 2020, 2020.11'],
[2020,'Estimation Method for Rotor Eddy Current Loss in Ultra-High-Speed Surface-Mounted Permanent Magnet Synchronous Motor','Dong-Min Kim, Jae-Hyun Kim, Min-Ro Park, Myung-Seop Lim','INTERMAG 2020, 2020.05'],
[2019,'Modeling, Design and Control of Wound-Field Synchronous Motor for High Energy Efficiency of Electric Vehicle','Min-Ro Park, Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim*, Jung-Pyo Hong','ECCE 2019, 2019.09'],
[2018,'Characteristics Analysis of Electric Motor using Ring Core Test and its Experimental Verification','Dong-Min Kim, Jun-Woo Chin, Myung-Seop Lim, Jung-Pyo Hong*','INTERMAG 2018, 2018.04'],
[2017,'Energy Efficiency of Electric Vehicle System Considering Driving Cycle','Dae-Kee Kim, Dong-Min Kim, Myung-Hwan Yoon, Jung-Pyo Hong*','ICESI 2017, 2017.03'],
[2017,'Electric Power Train Modeling of Series Hybrid Electric Vehicle','Seon-Cheol Jang, Dong-Min Kim, Dae-Kee Kim, Myung-Hwan Yoon, Jung-Pyo Hong*','ICESI 2017, 2017.03'],
[2016,'Design of Series Hybrid Electric Combat Vehicle Considering Traction Motor Model','Dae-Kee Kim, Dong-Min Kim, Jung-Pyo Hong*, Seungjae Min','ACDDE 2016, 2016.10'],
[2016,'Mechanical Stress Reduction Design for High-Speed IPM-type Machine for EV Traction','Kyoung-Soo Cha, Dong-Min Kim, Min-Ro Park, Myung-Hwan Yoon, Jung-Pyo Hong*','SIEFCON 2016, 2016.10'],
[2016,'Multipolar High-Speed IPMSM Design for EV Traction Considering Mechanical Stress','Kyoung-Soo Cha, Dong-Min Kim, Min-Ro Park, Myung-Hwan Yoon, Myung-Seop Lim, Jung-Pyo Hong*','IEEE VTC 2016-Fall, 2016.09'],
[2016,'Rare-Earth-Free Electric Motor Design for EV Traction Comparing Overall Vehicle Efficiency Considering Driving Cycle','Dong-Min Kim, Kyoung-Soo Cha, Myung-Seop Lim, Jung-Pyo Hong*','IEEE VTC 2016-Fall, 2016.09'],
[2016,'Cogging Torque Reduction Design for CVVT Using Response Surface Methodology','Jae-Yui Kim, Dong-Min Kim, Soo-Hwan Park, Jung-Pyo Hong*','ICESI 2016, 2016.03'],
[2016,'Range Extension of Electric Vehicle and Plug-in Hybrid Electric Vehicle by Improving Efficiency and Power Density of IPMSM','Dong-Min Kim, Young-Hoon Jung, Myung-Seop Lim, Jung-Pyo Hong*','ICESI 2016, 2016.03'],
[2016,'Prediction of Electric Motor Performance Considering Variation of Initial Magnetization Curve of Electrical Steel Sheet according to Manufacturing Process','Dong-Min Kim, Jun-Woo Chin, Jung-Pyo Hong*','MMM-INTERMAG 2016 Joint Conference, 2016.01'],
[2015,'Integrated Performance Optimization for Wheeled Combat Vehicle by Using Model-Based Design Approach','Sunghoon Lim, Woochul Lim, Dong-Min Kim, Seungjae Min*, Tae Hee Lee, Jung-Pyo Hong','WCSMO 2015, 2015.06'],
[2015,'Simulink Modeling for Hybrid Vehicle Dynamic Characteristics','Dae-Kee Kim, Dong-Min Kim, Seung-Hee Chai, Jung-Pyo Hong*','EVS28, 2015.05'],
[2013,'Temperature prediction of oil-cooled IPMSM for in-wheel direct-drive through lumped parameter thermal model','Jae-Han Sim, Seung-Hee Chai, Dong-Min Kim, Jung-Pyo Hong*','2013 ICEMS, 2013.10']];
// 국내 학술대회
const KC=[
[2023,'Investigation of Effect of Magnetic Core Characteristics on Inductor for Electric Power Conversion Devices','김동민, 이정환, 임상길*','한국자기학회 동계학술대회, 2023.11'],
[2023,'동특성 향상을 위한 고속제어기에 관한 연구','임상길, 김동민*, 임세현, 안효성, 박민수, 박민영, 최기선','한국산업융합학회 춘계학술대회, 2023.07'],
[2022,'FCEV용 모터 설계를 위한 차량 모델링','김동민*','MATLAB EXPO Korea 2022, 2022.06'],
[2021,'에너지 효율 향상을 위한 연료전지차용 공기압축기 초고속 모터의 최적 설계','김동민*, 김재현, 임명섭','대한전기학회 하계학술대회, 2021.07'],
[2021,'전기차용 2 모터 2 단변속 파워트레인 시스템의 다목적최적화','조준형, 권기한, 차경수, 김동민, 임명섭, 민승재*','한국자동차공학회 춘계학술대회, 2021.06'],
[2021,'근거리용 전기 자동차의 전비 향상을 위한 전기자 권선 절환 방법에 대한 연구','김동민*, 차경수, 임명섭','대한전기학회 전기기기 및 에너지변환시스템부문회 춘계학술대회, 2021.05'],
[2020,'크리깅 모델 기반의 SPMSM 턴 수 및 적층 길이 결정','고욱, 신선용, 임소연, 이수경, 김동민, 임명섭*','대한전기학회 전기기기 및 에너지변환시스템부문회 추계학술대회, 2020.10'],
[2020,'AC동손 및 회전자 와전류손을 고려한 고효율 초고속 영구자석 동기모터 최적설계','임소연, 신선용, 고욱, 이수경, 김동민, 임명섭*','대한전기학회 전기기기 및 에너지변환시스템부문회 추계학술대회, 2020.10'],
[2020,'Vibration Analysis on IPMSM Depending on Types of Eccentricity','김대기, 김재현, 김동민, 임명섭*','한국자기학회 하계학술연구발표회, 2020.07'],
[2020,'열등가회로를 이용한 수냉식 초고속 모터의 온도 분포 예측','임소연, 김동민, 진준우, 김기오, 임명섭*','대한전기학회 하계학술대회, 2020.07'],
[2020,'손실 최소화를 위한 대체모델 기반의 초고속 모터 고정자 형상 최적 설계','신선용, 김동민, 이수경, 김재현, 이태희, 임명섭*','대한전기학회 하계학술대회, 2020.07'],
[2020,'초고속 영구자석 동기 모터의 효율 개선을 위한 모터 사이즈 결정','이수경, 정영훈, 유준열, 김동민, 임명섭*','대한전기학회 하계학술대회, 2020.07'],
[2020,'분할코어를 적용한 EPS용 SPMSM의 설계변수에 따른 조립공차에 의한 코깅토크 분석','고욱, 차창준, 박진철, 김동민, 임명섭*','한국자동차공학회 춘계학술대회, 2020.07'],
[2020,'분할코어를 적용한 EPS용 SPMSM의 극 수, 슬롯 수에 따른 조립공차에 의한 코깅토크 분석','차창준, 박진철, 김동민, 박민로, 임명섭*','한국자동차공학회 춘계학술대회, 2020.07'],
[2019,'연료전지 전기자동차용 초고속 영구자석 동기전동기의 효율 최적설계','김재현, 김동민, 박현진, 홍정표*, 최규성, 양현섭, 조경석','한국자동차공학회 춘계학술대회, 2019.05'],
[2019,'하이브리드 에너지 저장장치를 고려한 연료전지 전기자동차의 모델링 및 연료전지 출력 패턴 예측','김동민, 김재현, 박현진, 홍정표*, 임명섭, 최규성, 양현섭, 조경석','한국자동차공학회 춘계학술대회, 2019.05'],
[2018,'Comparison of EV Traction Motor performance according to magnetic materials','조윤성, 김동민, 박현진, 홍정표*','한국자기학회 동계학술연구발표회, 2018.11'],
[2018,'수소 연료전지 자동차용 초고속 동기전동기의 영구자석 오버행 결정','이정민, 김재현, 김동민, 홍정표*, 최규성, 양현섭, 조경석','한국자동차공학회 추계학술대회, 2018.11'],
[2018,'기계적 응력을 고려한 수소 연료전지 자동차용 초고속 동기전동기의 회전자 설계','김재현, 김동민, 이정민, 홍정표*, 최규성, 양현섭, 조경석','한국자동차공학회 추계학술대회, 2018.11'],
[2016,'코깅 토크 저감을 위한 외전형 모터 최적설계','박종현, 김재의, 김동민, 홍정표*','한국자동차공학회 춘계학술대회, 2016.05'],
[2015,'동특성을 고려한 직렬 하이브리드 전투차량의 배터리 및 발전기 최적 용량 산정','김대기, 김동민, 채승희, 홍정표*','한국CADCAM학회 하계학술대회, 2015.08'],
[2015,'전기자동차 구동용 비희토류 자속집중형 전동기와 희토류 전동기의 주행사이클에 따른 차량 효율 비교','차경수, 김동민, 임명섭, 홍정표*','대한전기학회 하계학술대회, 2015.07'],
[2015,'하이브리드 차량 시스템 동특성 시뮬레이션 및 구동 모터 출력 산정','김대기, 김동민, 채승희, 홍정표*','한국자동차공학회 춘계학술대회, 2015.05'],
[2015,'동력체계를 고려한 전투차량의 기동성능 분석 모델 개발','임성훈, 임우철, 김동민, 민승재*, 이태희, 홍정표','한국CADCAM학회 동계학술대회, 2015.02'],
[2015,'직렬 하이브리드 전투 차량용 인휠 모터 모델링','김대기, 김동민, 채승희, 홍정표*, 안병준, 변재정','한국CADCAM학회 동계학술대회, 2015.02'],
[2014,'회전자 편심과 극호비를 이용한 EPS용 전동기의 코깅 토크 저감 최적설계','황성우, 김동민, 채승희, 홍정표*','한국자동차공학회 춘계학술대회, 2014.05'],
[2014,'회전자 형상에 따른 EPS용 전동기의 응답 특성','김동민, 황성우, 채승희, 홍정표*','한국자동차공학회 춘계학술대회, 2014.05'],
[2013,'유한요소 해석법과 등가회로 해석법의 결합에 의한 유도전동기의 특성해석','이수진, 김지민, 심재한, 김동민, 홍정표*','대한전기학회 하계학술대회, 2013.07']];
