import { ArrowLeft, Check, Clock, RefreshCw, Download, Edit, Tag } from "lucide-react";
import { Link } from "react-router";

export function SegmentDetailScreen() {
  const metrics = [
    { label: "고객 수", value: "1,284명", subValue: "18.2%" },
    { label: "예상 반응률", value: "32%", subValue: "상위 12%" },
    { label: "이탈 위험도", value: "낮음", subValue: "-8%" },
    { label: "모델 신뢰도", value: "91%", subValue: "v2.1" },
  ];

  const behaviors = [
    { label: "피드 조회 빈도", value: "일 평균 8.4회", progress: 84 },
    { label: "좋아요 전환", value: "조회 대비 14.8%", progress: 74 },
    { label: "구인글 조회", value: "주 3.1회", progress: 62 },
    { label: "지원 전환", value: "조회 대비 2.4%", progress: 24 },
  ];

  const samples = [
    { id: 1, label: "Feed 1", tag: "자연광 · 인물" },
    { id: 2, label: "Feed 2", tag: "야외 · 따뜻한 톤" },
    { id: 3, label: "Feed 3", tag: "자연광 · 인물" },
    { id: 4, label: "Feed 4", tag: "야외 · 따뜻한 톤" },
    { id: 5, label: "Feed 5", tag: "자연광 · 인물" },
    { id: 6, label: "Feed 6", tag: "야외 · 따뜻한 톤" },
  ];

  return (
    <div className="p-8">
      {/* Back Button */}
      <Link to="/segments" className="flex items-center gap-2 mb-6 hover:opacity-70" style={{ color: '#667085' }}>
        <ArrowLeft className="w-4 h-4" />
        <span>목록으로 돌아가기</span>
      </Link>

      {/* Hero Section */}
      <div className="bg-white rounded-lg border p-8 mb-6" style={{ borderColor: '#E4E7EC' }}>
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h1 className="text-3xl font-semibold" style={{ color: '#101828' }}>최근 피드 반응 고관여 고객</h1>
              <span className="px-3 py-1 rounded text-sm font-medium" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>
                Customer Segment
              </span>
              <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: '#FEF3F2', color: '#F04438' }}>
                검토 필요
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm" style={{ color: '#667085' }}>
              <span>생성 모델: behavior-seg-v2.1</span>
              <span>생성 시점: 2026.05.12</span>
              <span>신뢰도: 91%</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
              <Check className="w-4 h-4" />
              승인
            </button>
            <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
              <Clock className="w-4 h-4" />
              보류
            </button>
            <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
              <RefreshCw className="w-4 h-4" />
              재분석
            </button>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div className="bg-white rounded-lg border p-6 mb-6" style={{ borderColor: '#E4E7EC' }}>
        <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>AI Summary</h2>
        <p className="mb-4 leading-relaxed" style={{ color: '#101828' }}>
          최근 14일간 피드 조회와 좋아요 빈도가 높고, 자연광·인물 중심 피드에 강하게 반응한 고객군입니다. 구인글 지원 전환은 아직 낮아 리마인드 또는 혜택성 캠페인 후보로 적합합니다.
        </p>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>피드 고관여</span>
          <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>최근 활동성 높음</span>
          <span className="px-3 py-1 rounded-full text-sm" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>지원 전환 낮음</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
            <div className="text-sm mb-2" style={{ color: '#667085' }}>{metric.label}</div>
            <div className="text-2xl font-semibold mb-1" style={{ color: '#101828' }}>{metric.value}</div>
            <div className="text-sm" style={{ color: '#12B76A' }}>{metric.subValue}</div>
          </div>
        ))}
      </div>

      {/* Behavior Pattern */}
      <div className="bg-white rounded-lg border p-6 mb-6" style={{ borderColor: '#E4E7EC' }}>
        <h2 className="text-lg font-semibold mb-6" style={{ color: '#101828' }}>Behavior Pattern</h2>
        <div className="space-y-5">
          {behaviors.map((behavior) => (
            <div key={behavior.label}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium" style={{ color: '#101828' }}>{behavior.label}</span>
                <span className="text-sm font-medium" style={{ color: '#465FFF' }}>{behavior.value}</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: '#F4F7FA' }}>
                <div
                  className="h-full rounded-full"
                  style={{ backgroundColor: '#465FFF', width: `${behavior.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Related Samples */}
      <div className="bg-white rounded-lg border p-6 mb-6" style={{ borderColor: '#E4E7EC' }}>
        <h2 className="text-lg font-semibold mb-6" style={{ color: '#101828' }}>Related Samples</h2>
        <div className="grid grid-cols-6 gap-4">
          {samples.map((sample) => (
            <div key={sample.id} className="border rounded-lg overflow-hidden" style={{ borderColor: '#E4E7EC' }}>
              <div className="aspect-square flex items-center justify-center" style={{ backgroundColor: '#F9FAFB' }}>
                <div className="text-4xl" style={{ color: '#E4E7EC' }}>📷</div>
              </div>
              <div className="p-3">
                <div className="text-sm font-medium mb-1" style={{ color: '#101828' }}>{sample.label}</div>
                <div className="text-xs" style={{ color: '#667085' }}>{sample.tag}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Operator Review */}
      <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
        <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Operator Review</h2>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <Edit className="w-4 h-4" />
            이름 수정
          </button>
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <Edit className="w-4 h-4" />
            설명 수정
          </button>
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <Tag className="w-4 h-4" />
            라벨 수정
          </button>
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <Download className="w-4 h-4" />
            CSV Export
          </button>
          <button className="px-6 py-2 rounded-lg ml-auto" style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}>
            캠페인에 활용하기
          </button>
        </div>
      </div>
    </div>
  );
}
