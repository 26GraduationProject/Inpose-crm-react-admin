import { Play, RotateCcw, ThumbsUp, Minus, ThumbsDown } from "lucide-react";
import { useState } from "react";

export function TestLabScreen() {
  const [activeTab, setActiveTab] = useState<"customer" | "feed" | "jobpost">("customer");

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2" style={{ color: '#101828' }}>Test Lab</h1>
        <p style={{ color: '#667085' }}>개별 고객, 피드, 구인글에 대한 AI 분류 테스트</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Test Input */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Test Input</h2>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b" style={{ borderColor: '#E4E7EC' }}>
            {[
              { key: "customer", label: "Customer ID" },
              { key: "feed", label: "Feed ID" },
              { key: "jobpost", label: "Job Post ID" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className="px-4 py-2 font-medium border-b-2 transition-colors"
                style={{
                  borderColor: activeTab === tab.key ? '#465FFF' : 'transparent',
                  color: activeTab === tab.key ? '#465FFF' : '#667085',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2" style={{ color: '#101828' }}>
              {activeTab === "customer" && "Customer ID"}
              {activeTab === "feed" && "Feed ID"}
              {activeTab === "jobpost" && "Job Post ID"}
            </label>
            <input
              type="text"
              defaultValue="user_48291"
              className="w-full px-4 py-2 rounded-lg border"
              style={{ borderColor: '#E4E7EC', color: '#101828' }}
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <button className="flex-1 px-4 py-2 rounded-lg flex items-center justify-center gap-2" style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}>
              <Play className="w-4 h-4" />
              AI 분류 테스트 실행
            </button>
            <button className="px-4 py-2 rounded-lg border flex items-center gap-2" style={{ borderColor: '#E4E7EC', color: '#667085' }}>
              <RotateCcw className="w-4 h-4" />
              초기화
            </button>
          </div>
        </div>

        {/* Classification Result */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Classification Result</h2>

          <div className="mb-4">
            <div className="text-sm mb-2" style={{ color: '#667085' }}>Matched Segment</div>
            <div className="text-xl font-semibold mb-3" style={{ color: '#101828' }}>
              최근 피드 반응 고관여 고객
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded text-sm font-medium" style={{ backgroundColor: '#ECFDF3', color: '#12B76A' }}>
                매칭 신뢰도 91%
              </span>
              <span className="px-3 py-1 rounded text-sm font-medium" style={{ backgroundColor: '#EEF4FF', color: '#465FFF' }}>
                Customer Segment
              </span>
            </div>
          </div>

          <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: '#F9FAFB' }}>
            <div className="text-sm font-medium mb-1" style={{ color: '#101828' }}>근거</div>
            <p className="text-sm leading-relaxed" style={{ color: '#667085' }}>
              최근 14일간 피드 조회 118회, 좋아요 19회, 자연광 인물 피드 선호도가 전체 평균보다 높음.
            </p>
          </div>
        </div>

        {/* Sample Context */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Sample Context</h2>

          <div className="space-y-3">
            {[
              { label: "프로필 등록", value: "완료", color: "#12B76A" },
              { label: "최근 접속", value: "1일 전", color: "#101828" },
              { label: "피드 조회", value: "118회 / 14일", color: "#101828" },
              { label: "좋아요", value: "19회 / 14일", color: "#101828" },
              { label: "구인글 조회", value: "8회 / 14일", color: "#101828" },
              { label: "지원 완료", value: "0회", color: "#F04438" },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b" style={{ borderColor: '#E4E7EC' }}>
                <span className="text-sm" style={{ color: '#667085' }}>{item.label}</span>
                <span className="text-sm font-medium" style={{ color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Operator Feedback */}
        <div className="bg-white rounded-lg border p-6" style={{ borderColor: '#E4E7EC' }}>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#101828' }}>Operator Feedback</h2>

          <p className="text-sm mb-4" style={{ color: '#667085' }}>
            AI 분류 결과가 운영자가 기대한 기준과 맞는지 샘플 단위로 기록합니다.
          </p>

          {/* Feedback Buttons */}
          <div className="flex items-center gap-3 mb-4">
            <button className="flex-1 px-4 py-2 rounded-lg border flex items-center justify-center gap-2 hover:bg-green-50" style={{ borderColor: '#E4E7EC', color: '#12B76A' }}>
              <ThumbsUp className="w-4 h-4" />
              적절함
            </button>
            <button className="flex-1 px-4 py-2 rounded-lg border flex items-center justify-center gap-2 hover:bg-yellow-50" style={{ borderColor: '#E4E7EC', color: '#F79009' }}>
              <Minus className="w-4 h-4" />
              애매함
            </button>
            <button className="flex-1 px-4 py-2 rounded-lg border flex items-center justify-center gap-2 hover:bg-red-50" style={{ borderColor: '#E4E7EC', color: '#F04438' }}>
              <ThumbsDown className="w-4 h-4" />
              부적절함
            </button>
          </div>

          {/* Memo */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2" style={{ color: '#101828' }}>메모</label>
            <textarea
              rows={3}
              defaultValue="피드 반응은 강하지만 구인글 지원 전환이 낮아 캠페인 문구는 행동 유도형이 적합해 보임."
              className="w-full px-4 py-2 rounded-lg border resize-none"
              style={{ borderColor: '#E4E7EC', color: '#101828' }}
            />
          </div>

          <button className="w-full px-4 py-2 rounded-lg" style={{ backgroundColor: '#465FFF', color: '#FFFFFF' }}>
            피드백 저장
          </button>
        </div>
      </div>
    </div>
  );
}
