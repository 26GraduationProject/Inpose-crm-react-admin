import { Download, RefreshCw } from "lucide-react";
import { Link } from "react-router";

export function SegmentsScreen() {
  const segments = [
    {
      id: "1",
      name: "최근 피드 반응 고관여 고객",
      created: "2026.05.12",
      type: "Customer",
      size: "1,284명",
      features: "피드 조회 많음 · 좋아요 빈도 높음",
      response: "32%",
      confidence: "91%",
      status: "검토 필요",
    },
    {
      id: "2",
      name: "상업 촬영 관심 모델 후보군",
      created: "2026.05.11",
      type: "Hybrid",
      size: "486명",
      features: "구인글 조회 많음 · 프로필 완료",
      response: "27%",
      confidence: "84%",
      status: "검토 필요",
    },
    {
      id: "3",
      name: "감성 인물사진 선호 피드 클러스터",
      created: "2026.05.10",
      type: "Feed",
      size: "342개",
      features: "자연광 · 인물 중심 · 따뜻한 톤",
      response: "-",
      confidence: "88%",
      status: "승인됨",
    },
    {
      id: "4",
      name: "단기 촬영 구인글 반응 고객군",
      created: "2026.05.09",
      type: "Job Post",
      size: "128개",
      features: "단기 일정 · 수도권 · 빠른 지원",
      response: "24%",
      confidence: "79%",
      status: "보류",
    },
    {
      id: "5",
      name: "프로필 미완료 이탈 위험 고객",
      created: "2026.05.08",
      type: "Customer",
      size: "936명",
      features: "가입 후 7일 · 프로필 미완성",
      response: "18%",
      confidence: "82%",
      status: "검토 필요",
    },
    {
      id: "6",
      name: "야외 스냅 관심 고객군",
      created: "2026.05.07",
      type: "Hybrid",
      size: "642명",
      features: "야외 피드 좋아요 · 지원 미전환",
      response: "29%",
      confidence: "87%",
      status: "승인됨",
    },
  ];

  const getTypeColor = (type: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      Customer: { bg: "#EEF4FF", text: "#465FFF" },
      Hybrid: { bg: "#F4F3FF", text: "#7A5AF8" },
      Feed: { bg: "#EFF8FF", text: "#2E90FA" },
      "Job Post": { bg: "#FEF6EE", text: "#F79009" },
    };
    return colors[type] || colors.Customer;
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      "검토 필요": { bg: "#FEF3F2", text: "#F04438" },
      승인됨: { bg: "#ECFDF3", text: "#12B76A" },
      보류: { bg: "#FFFAEB", text: "#F79009" },
    };
    return colors[status] || colors["검토 필요"];
  };

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>AI Segments</h1>
          <p style={{ color: '#667085' }}>AI가 생성한 세그먼트를 검토하고 관리합니다</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border mb-6 p-4 flex items-center justify-between" style={{ borderColor: '#E4E7EC' }}>
        <div className="flex items-center gap-4">
          <select className="px-3 py-2 rounded-lg border" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <option>Type: All</option>
            <option>Customer</option>
            <option>Hybrid</option>
            <option>Feed</option>
            <option>Job Post</option>
          </select>
          <select className="px-3 py-2 rounded-lg border" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <option>Status: Review Needed</option>
            <option>승인됨</option>
            <option>보류</option>
          </select>
          <select className="px-3 py-2 rounded-lg border" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <option>Model: All</option>
            <option>behavior-seg</option>
            <option>image-cluster</option>
          </select>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2 hover:bg-gray-50" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <Download className="w-4 h-4" />
            CSV Export
          </button>
          <button className="px-4 py-2 rounded-lg border flex items-center gap-2 hover:bg-gray-50" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
            <RefreshCw className="w-4 h-4" />
            재분석 요청
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: '#E4E7EC' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F9FAFB' }}>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  세그먼트
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  유형
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  규모
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  주요 특징
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  예상 반응
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  신뢰도
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  상태
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  액션
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: '#E4E7EC' }}>
              {segments.map((segment) => {
                const typeColor = getTypeColor(segment.type);
                const statusColor = getStatusColor(segment.status);
                return (
                  <tr key={segment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-medium mb-1" style={{ color: '#101828' }}>{segment.name}</div>
                      <div className="text-sm" style={{ color: '#667085' }}>생성: {segment.created}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2 py-1 rounded text-sm font-medium"
                        style={{ backgroundColor: typeColor.bg, color: typeColor.text }}
                      >
                        {segment.type}
                      </span>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#101828' }}>{segment.size}</td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#667085' }}>{segment.features}</td>
                    <td className="px-6 py-4 font-medium" style={{ color: '#101828' }}>{segment.response}</td>
                    <td className="px-6 py-4 font-medium" style={{ color: '#101828' }}>{segment.confidence}</td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{ backgroundColor: statusColor.bg, color: statusColor.text }}
                      >
                        {segment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/segments/${segment.id}`}
                        className="px-4 py-2 rounded-lg text-sm font-medium"
                        style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}
                      >
                        상세
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
