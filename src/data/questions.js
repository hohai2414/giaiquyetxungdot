export const questions = [
  {
    id: 1,
    type: 'poll',
    question: 'Bạn từng gặp tình huống nào nhiều nhất?',
    options: [
      { id: 'A', text: 'Nhân viên phản biện sếp' },
      { id: 'B', text: 'Nhân viên không reply ngoài giờ' },
      { id: 'C', text: 'Sếp feedback quá chung chung' },
      { id: 'D', text: 'Gen Z nghỉ việc đột ngột' }
    ],
    isPoll: true,
    explanation: 'Dù chọn gì thì giao tiếp vẫn là chìa khóa giải quyết vấn đề!'
  },
  {
    id: 2,
    type: 'multiple_choice',
    question: 'Điều nào dễ gây conflict nhất với Gen Z?',
    options: [
      { id: 'A', text: 'KPI rõ ràng' },
      { id: 'B', text: 'Micromanagement' },
      { id: 'C', text: 'Flexible working' },
      { id: 'D', text: 'Team building' }
    ],
    correctAnswer: 'B',
    explanation: 'Gen Z thường phản ứng mạnh với việc bị kiểm soát quá mức.'
  },
  {
    id: 3,
    type: 'true_false',
    question: '"Gen Z thích được giải thích lý do thay vì chỉ nhận mệnh lệnh."',
    options: [
      { id: 'TRUE', text: 'Đúng (True)' },
      { id: 'FALSE', text: 'Sai (False)' }
    ],
    correctAnswer: 'TRUE',
    explanation: 'Họ cần hiểu "Tại sao" để cảm thấy công việc có ý nghĩa và đóng góp tốt hơn.'
  },
  {
    id: 4,
    type: 'scenario',
    question: 'Sếp nói:\n"Làm lại đi."\n\nCách phản hồi nào tốt hơn?',
    options: [
      { id: 'A', text: '"Làm chưa đạt."' },
      { id: 'B', text: '"Phần này cần chỉnh thêm dữ liệu và format trước 4PM."' }
    ],
    correctAnswer: 'B',
    explanation: 'Cần đưa ra feedback rõ ràng và actionable (có thể hành động ngay).'
  },
  {
    id: 5,
    type: 'drag_drop',
    question: 'Chọn đúng nhóm phong cách:',
    options: [
      { id: 'A', text: 'Feedback cuối năm, Ưu tiên kỷ luật' },
      { id: 'B', text: 'Feedback liên tục, Ưu tiên linh hoạt' }
    ],
    correctAnswer: 'B',
    explanation: 'Gen Z ưu tiên linh hoạt và muốn nhận feedback liên tục thay vì đợi cuối năm.'
  },
  {
    id: 6,
    type: 'multiple_choice',
    question: 'Trong mô hình SBI, chữ "B" là gì?',
    options: [
      { id: 'A', text: 'Business' },
      { id: 'B', text: 'Behavior' },
      { id: 'C', text: 'Balance' },
      { id: 'D', text: 'Benefit' }
    ],
    correctAnswer: 'B',
    explanation: 'SBI: Situation (Tình huống) - Behavior (Hành vi) - Impact (Tác động).'
  },
  {
    id: 7,
    type: 'scenario',
    question: 'Nhân viên nói:\n"Em không thoải mái khi bị nhắn tin sau 11PM."\n\nPhản hồi nào phù hợp hơn?',
    options: [
      { id: 'A', text: '"Đó là trách nhiệm công việc."' },
      { id: 'B', text: '"Anh hiểu, mình thống nhất thời gian hỗ trợ khẩn cấp nhé."' }
    ],
    correctAnswer: 'B',
    explanation: 'Tôn trọng ranh giới công việc-cuộc sống và tìm ra giải pháp chung.'
  },
  {
    id: 8,
    type: 'fast_decision',
    question: 'Kỹ năng quan trọng nhất khi xử lý xung đột là gì?',
    options: [
      { id: 'A', text: 'Ra lệnh nhanh' },
      { id: 'B', text: 'Tranh luận đúng sai' },
      { id: 'C', text: 'Lắng nghe' },
      { id: 'D', text: 'Phê bình trực tiếp' }
    ],
    correctAnswer: 'C',
    explanation: 'Lắng nghe là bước đầu tiên để hiểu nguyên nhân gốc rễ.'
  },
  {
    id: 9,
    type: 'multiple_choice',
    question: 'Công thức xử lý conflict hiệu quả là:',
    options: [
      { id: 'A', text: 'Control + Pressure' },
      { id: 'B', text: 'Listening + Clarification + Agreement' },
      { id: 'C', text: 'Deadline + KPI + Warning' },
      { id: 'D', text: 'Authority + Discipline' }
    ],
    correctAnswer: 'B',
    explanation: 'Lắng nghe -> Làm rõ vấn đề -> Thống nhất giải pháp.'
  }
];
