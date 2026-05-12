import { ArrowUpRight, TrendingUp } from "lucide-react";
import { Link } from "react-router";

export function OverviewScreen() {
  const metrics = [
    { label: "전체 세그먼트", value: "42", change: "+12%", trend: "up" },
    { label: "검토 필요", value: "18", change: "+6", trend: "up" },
    { label: "승인됨", value: "16", change: "+4", trend: "up" },
    { label: "평균 신뢰도", value: "86.4%", change: "+2.1", trend: "up" },
  ];

  const reviewQueue = [
    { name: "최근 피드 반응 고관여 고객", type: "Customer", size: "1,284명", confidence: "91%", status: "검토 필요" },
    { name: "상업 촬영 관심 모델 후보군", type: "Hybrid", size: "486명", confidence: "84%", status: "검토 필요" },
    { name: "단기 촬영 구인글 반응 고객군", type: "Job Post", size: "731명", confidence: "79%", status: "보류" },
  ];

  const distribution = [
    { type: "Customer", percentage: 48, color: "#465FFF" },
    { type: "Hybrid", percentage: 26, color: "#7A5AF8" },
    { type: "Feed", percentage: 16, color: "#2E90FA" },
    { type: "Job Post", percentage: 10, color: "#F79009" },
  ];

  const activities = [
    { text: "이미지 임베딩 클러스터 v1.3 실행 완료 · 342개 피드 재분류", time: "2시간 전" },
    { text: '운영자 김PM이 "감성 인물사진 선호 피드 클러스터" 승인', time: "5시간 전" },
    { text: "행동 기반 세그먼트 v2.1에서 신규 고객군 5개 생성", time: "1일 전" },
    { text: "상업 촬영 후보군 세그먼트 재분석 요청", time: "1일 전" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>Overview Dashboard</h1>
        <p style={{ color: '#667085' }}>AI 세그먼트 생성 및 운영 현황</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => (
          <div key={metric.label} className="bg-white rounded-lg p-6 border" style={{ borderColor: '#E4E7EC' }}>
            <div className="text-sm mb-2" style={{ color: '#667085' }}>{metric.label}</div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-semibold" style={{ color: '#101828' }}>{metric.value}</div>
              <div className="flex items-center gap-1 text-sm" style={{ color: '#12B76A' }}>
                <TrendingUp className="w-4 h-4" />
                <span>{metric.change}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Review Queue */}
        <div className="col-span-2 bg-white rounded-lg border" style={{ borderColor: '#E4E7EC' }}>
          <div className="p-6 border-b" style={{ borderColor: '#E4E7EC' }}>
            <h2 className="text-lg font-semibold" style={{ color: '#101828' }}>Review Queue</h2>
          </div>
          <div className="p-6 space-y-4">
            {reviewQueue.map((item, idx) => (
              <Link
                key={idx}
                to="/segments/1"
                className="flex items-center justify-between p-4 rounded-lg border hover:border-primary transition-colors"
                style={{ borderColor: '#E4E7EC' }}
              >
                <div className="flex-1">
                  <div className="font-medium mb-1" style={{ color: '#101828' }}>{item.name}</div>
                  <div className="flex items-center gap-3 text-sm" style={{ color: '#667085' }}>
                    <span className="px-2 py-0.5 rounded" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>
                      {item.type}
                    </span>
                    <span>{item.size}</span>
                    <span>신뢰도 {item.confidence}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-1 rounded-full text-sm"
                    style={{
                      backgroundColor: item.status === "검토 필요" ? "#FEF3F2" : "#FFFAEB",
                      color: item.status === "검토 필요" ? "#F04438" : "#F79009",
                    }}
                  >
                    {item.status}
                  </span>
                  <ArrowUpRight className="w-5 h-5" style={{ color: '#667085' }} />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Distribution */}
          <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Segment Type Distribution</h2>
            <div className="space-y-3">
              {distribution.map((item) => (
                <div key={item.type}>
                  <div className="flex items-center justify-between mb-1 text-sm">
                    <span style={{ color: '#667085' }}>{item.type}</span>
                    <span style={{ color: '#101828' }} className="font-medium">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full" style={{ backgroundColor: '#F4F7FA' }}>
                    <div
                      className="h-full rounded-full"
                      style={{ backgroundColor: item.color, width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Recent Activity</h2>
            <div className="space-y-4">
              {activities.map((activity, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#465FFF' }} />
                  <div className="flex-1">
                    <div className="text-sm mb-1" style={{ color: '#101828' }}>{activity.text}</div>
                    <div className="text-xs" style={{ color: '#667085' }}>{activity.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
