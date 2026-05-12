import { ArrowRight, Settings, Database, Tag, Users } from "lucide-react";
import { Link } from "react-router";

export function CampaignScreen() {
  const settingsItems = [
    { icon: Database, label: "Data Sources", description: "피드, 구인글, 유저 행동 데이터 연결 설정" },
    { icon: Settings, label: "Event Schema", description: "추적할 이벤트와 속성 정의" },
    { icon: Tag, label: "Segment Labels", description: "세그먼트 분류용 라벨 관리" },
    { icon: Users, label: "User Permission", description: "운영자 권한 및 접근 제어" },
  ];

  const tokens = [
    { name: "Primary", color: "#465FFF" },
    { name: "Success", color: "#12B76A" },
    { name: "Warning", color: "#F79009" },
    { name: "Danger", color: "#F04438" },
    { name: "Info", color: "#2E90FA" },
    { name: "Sidebar", color: "#101828" },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>Campaign Operations</h1>
        <p style={{ color: '#667085' }}>캠페인 운영 및 설정 (2학기 범위)</p>
      </div>

      {/* Coming Soon Section */}
      <div className="bg-white rounded-lg border p-8 mb-6" style={{ borderColor: '#E4E7EC' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: '#EEF4FF' }}>
            <Settings className="w-10 h-10" style={{ color: '#465FFF' }} />
          </div>
          <h2 className="text-2xl font-semibold mb-4" style={{ color: '#101828' }}>Campaign Operations - Coming Soon</h2>
          <p className="text-lg leading-relaxed mb-8" style={{ color: '#667085' }}>
            2학기 범위에서 푸시 발송, CTR 추적, 성과 모니터링, 자동 최적화를 검토합니다. 1학기 MVP에서는 승인된 세그먼트를 캠페인 타겟 후보로 저장하고 상세 화면에서 CTA만 제공합니다.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/segments"
              className="px-6 py-3 rounded-lg flex items-center gap-2"
              style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}
            >
              승인된 세그먼트 보기
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/segments/1"
              className="px-6 py-3 rounded-lg border flex items-center gap-2"
              style={{ borderColor: '#E4E7EC', color: '#101828' }}
            >
              세그먼트 상세로 이동
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Settings Preview */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-6" style={{ color: '#101828' }}>Settings Preview</h2>
          <div className="space-y-4">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-lg border" style={{ borderColor: '#E4E7EC' }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F9FAFB' }}>
                    <Icon className="w-5 h-5" style={{ color: '#667085' }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium mb-1" style={{ color: '#101828' }}>{item.label}</div>
                    <div className="text-sm" style={{ color: '#667085' }}>{item.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Design Token Preview */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-6" style={{ color: '#101828' }}>Design Token Preview</h2>
          <div className="space-y-4">
            {tokens.map((token) => (
              <div key={token.name} className="flex items-center justify-between p-4 rounded-lg border" style={{ borderColor: '#E4E7EC' }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg border" style={{ backgroundColor: token.color, borderColor: '#E4E7EC' }} />
                  <div>
                    <div className="font-medium" style={{ color: '#101828' }}>{token.name}</div>
                    <div className="text-sm font-mono" style={{ color: '#667085' }}>{token.color}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
