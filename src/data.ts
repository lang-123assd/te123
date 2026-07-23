import { Dataset } from './types';

export const SAMPLE_DATASETS: Dataset[] = [
  {
    id: 'smartphone',
    title: '📱 학생별 스마트폰 사용 시간',
    description: '학급 친구들의 하루 평균 스마트폰 사용 시간(시간) 데이터입니다. 이 데이터를 통해 우리 반 학생들의 스마트폰 사용 습관을 분석해 볼 수 있습니다.',
    data: [
      { id: '1', label: '김민수', value: 4 },
      { id: '2', label: '이영희', value: 3 },
      { id: '3', label: '박지훈', value: 5 },
      { id: '4', label: '최수진', value: 2 },
      { id: '5', label: '정우성', value: 6 },
    ],
  },
  {
    id: 'temperature',
    title: '🌡️ 상반기 월별 평균 기온',
    description: '우리나라의 1월부터 6월까지의 월별 평균 기온(°C) 데이터입니다. 기온이 어떻게 변화하는지 꺾은선 그래프로 확인하면 추이를 쉽게 파악할 수 있습니다.',
    data: [
      { id: '1', label: '1월', value: -2 },
      { id: '2', label: '2월', value: 0 },
      { id: '3', label: '3월', value: 5 },
      { id: '4', label: '4월', value: 12 },
      { id: '5', label: '5월', value: 18 },
      { id: '6', label: '6월', value: 22 },
    ],
  },
  {
    id: 'subjects',
    title: '📚 가장 좋아하는 과목',
    description: '학급 친구들이 가장 좋아하는 과목을 조사한 학생 수(명) 데이터입니다. 원 그래프를 활용하면 전체에서 각 과목이 차지하는 비율을 한눈에 볼 수 있습니다.',
    data: [
      { id: '1', label: '국어', value: 5 },
      { id: '2', label: '수학', value: 3 },
      { id: '3', label: '영어', value: 6 },
      { id: '4', label: '정보', value: 12 },
      { id: '5', label: '체육', value: 8 },
    ],
  },
];
