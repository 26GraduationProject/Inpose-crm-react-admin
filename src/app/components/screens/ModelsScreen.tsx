export function ModelsScreen() {
  const models = [
    {
      name: "behavior-seg",
      type: "행동 기반",
      version: "v2.1",
      lastRun: "2026.05.12",
      segments: "18개",
      avgConfidence: "86%",
      status: "Active",
    },
    {
      name: "image-cluster",
      type: "이미지 임베딩",
      version: "v1.3",
      lastRun: "2026.05.11",
      segments: "9개",
      avgConfidence: "88%",
      status: "Active",
    },
    {
      name: "job-text-classifier",
      type: "구인글 텍스트",
      version: "v1.8",
      lastRun: "2026.05.10",
      segments: "7개",
      avgConfidence: "82%",
      status: "Active",
    },
    {
      name: "hybrid-recommender",
      type: "혼합 모델",
      version: "v0.9",
      lastRun: "2026.05.08",
      segments: "8개",
      avgConfidence: "79%",
      status: "Review",
    },
    {
      name: "profile-risk",
      type: "이탈 위험",
      version: "v1.2",
      lastRun: "2026.05.07",
      segments: "5개",
      avgConfidence: "84%",
      status: "Deprecated",
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, { bg: string; text: string }> = {
      Active: { bg: "#ECFDF3", text: "#12B76A" },
      Review: { bg: "#FFFAEB", text: "#F79009" },
      Deprecated: { bg: "#F2F4F7", text: "#667085" },
    };
    return colors[status] || colors.Active;
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>Model Management</h1>
        <p style={{ color: '#667085' }}>세그먼트를 생성한 AI 모델 관리</p>
      </div>

      {/* Info Box */}
      <div className="bg-blue-50 border rounded-lg p-4 mb-6" style={{ borderColor: '#2E90FA', backgroundColor: '#EFF8FF' }}>
        <p className="text-sm" style={{ color: '#2E90FA' }}>
          운영자용 모델 관리는 MLOps 지표보다 '어떤 모델이 어떤 세그먼트를 만들었는지' 확인하는 보조 화면으로 제한합니다.
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border overflow-hidden" style={{ borderColor: '#E4E7EC' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead style={{ backgroundColor: '#F9FAFB' }}>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  모델명
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  유형
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  버전
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  최근 실행
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  생성 세그먼트
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  평균 신뢰도
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider" style={{ color: '#667085' }}>
                  상태
                </th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: '#E4E7EC' }}>
              {models.map((model, idx) => {
                const statusColor = getStatusColor(model.status);
                return (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium" style={{ color: '#101828' }}>
                      {model.name}
                    </td>
                    <td className="px-6 py-4" style={{ color: '#667085' }}>
                      {model.type}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 rounded text-sm font-mono" style={{ backgroundColor: '#F9FAFB', color: '#101828' }}>
                        {model.version}
                      </span>
                    </td>
                    <td className="px-6 py-4" style={{ color: '#667085' }}>
                      {model.lastRun}
                    </td>
                    <td className="px-6 py-4 font-medium" style={{ color: '#101828' }}>
                      {model.segments}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 max-w-24 h-2 rounded-full" style={{ backgroundColor: '#F4F7FA' }}>
                          <div
                            className="h-full rounded-full"
                            style={{ backgroundColor: '#465FFF', width: model.avgConfidence }}
                          />
                        </div>
                        <span className="font-medium" style={{ color: '#101828' }}>{model.avgConfidence}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-sm font-medium"
                        style={{ backgroundColor: statusColor.bg, color: statusColor.text }}
                      >
                        {model.status}
                      </span>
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
