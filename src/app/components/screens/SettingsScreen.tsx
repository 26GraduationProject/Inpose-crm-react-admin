import { Database, Settings as SettingsIcon, Tag, Users, Save } from "lucide-react";

export function SettingsScreen() {
  const sections = [
    {
      icon: Database,
      title: "Data Sources",
      description: "피드, 구인글, 유저 행동 데이터 연결 설정",
      fields: [
        { label: "피드 데이터 소스", value: "PostgreSQL - feeds_db", type: "text" },
        { label: "구인글 데이터 소스", value: "PostgreSQL - jobs_db", type: "text" },
        { label: "행동 이벤트 스트림", value: "Kafka - user_events", type: "text" },
      ],
    },
    {
      icon: SettingsIcon,
      title: "Event Schema",
      description: "추적할 이벤트와 속성 정의",
      fields: [
        { label: "피드 조회 이벤트", value: "feed_view", type: "text" },
        { label: "좋아요 이벤트", value: "feed_like", type: "text" },
        { label: "구인글 조회 이벤트", value: "job_view", type: "text" },
        { label: "지원 완료 이벤트", value: "job_apply", type: "text" },
      ],
    },
    {
      icon: Tag,
      title: "Segment Labels",
      description: "세그먼트 분류용 라벨 관리",
      fields: [
        { label: "활성 라벨", value: "12개 등록됨", type: "readonly" },
      ],
    },
    {
      icon: Users,
      title: "User Permission",
      description: "운영자 권한 및 접근 제어",
      fields: [
        { label: "관리자", value: "전체 접근", type: "select" },
        { label: "운영자", value: "검토 및 수정", type: "select" },
        { label: "마케터", value: "조회 전용", type: "select" },
      ],
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>Settings</h1>
        <p style={{ color: '#667085' }}>시스템 설정 및 권한 관리</p>
      </div>

      <div className="space-y-6">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <div key={section.title} className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#EEF4FF' }}>
                  <Icon className="w-6 h-6" style={{ color: '#465FFF' }} />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold mb-1" style={{ color: '#101828' }}>{section.title}</h2>
                  <p className="text-sm" style={{ color: '#667085' }}>{section.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                {section.fields.map((field) => (
                  <div key={field.label}>
                    <label className="block text-sm font-medium mb-2" style={{ color: '#101828' }}>
                      {field.label}
                    </label>
                    {field.type === "readonly" ? (
                      <div className="px-4 py-2 rounded-lg" style={{ backgroundColor: '#F9FAFB', color: '#667085' }}>
                        {field.value}
                      </div>
                    ) : field.type === "select" ? (
                      <select className="w-full px-4 py-2 rounded-lg border" style={{ borderColor: '#E4E7EC', color: '#101828' }}>
                        <option>{field.value}</option>
                      </select>
                    ) : (
                      <input
                        type="text"
                        defaultValue={field.value}
                        className="w-full px-4 py-2 rounded-lg border"
                        style={{ borderColor: '#E4E7EC', color: '#101828' }}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t flex justify-end" style={{ borderColor: '#E4E7EC' }}>
                <button className="px-6 py-2 rounded-lg flex items-center gap-2" style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}>
                  <Save className="w-4 h-4" />
                  저장
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
