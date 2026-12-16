/* Bộ tiêu chí từ trang TIEU_CHI của QUẢN LÝ ĐÁNH GIÁ VIÊN CHỨC.xlsx; chỉ trích xuất tiêu chí, không gồm hồ sơ nhân sự. */
const criterionGroups = {
  "TAT_CA": [
    [
      "Phẩm chất chính trị, đạo đức nghề nghiệp, lối sống",
      10,
      "CHUNG01",
      "TIÊU CHÍ CHUNG",
      "Chấp hành chủ trương; đạo đức, quy tắc ứng xử; tinh thần nêu gương",
      "common"
    ],
    [
      "Chấp hành kỷ luật, kỷ cương, nội quy, quy chế",
      7,
      "CHUNG02",
      "TIÊU CHÍ CHUNG",
      "Ngày công; giờ giấc; quy chế làm việc; quy định của đơn vị",
      "common"
    ],
    [
      "Năng lực chuyên môn, nghiệp vụ theo vị trí việc làm",
      6,
      "CHUNG03",
      "TIÊU CHÍ CHUNG",
      "Kết quả thực hiện nghiệp vụ; hồ sơ; sản phẩm công việc",
      "common"
    ],
    [
      "Tinh thần trách nhiệm, phối hợp, thái độ phục vụ",
      4,
      "CHUNG04",
      "TIÊU CHÍ CHUNG",
      "Phối hợp công tác; phản hồi; trách nhiệm với nhiệm vụ được giao",
      "common"
    ],
    [
      "Đổi mới, sáng tạo, chuyển đổi số",
      3,
      "CHUNG05",
      "TIÊU CHÍ CHUNG",
      "Ứng dụng CNTT; cải tiến cách làm; sản phẩm số",
      "common"
    ]
  ],
  "GIAO_VIEN": [
    [
      "Thực hiện chương trình, kế hoạch giáo dục, định mức giảng dạy",
      10,
      "GV01",
      "CHUYÊN MÔN",
      "Kế hoạch giáo dục; phân phối chương trình; sổ theo dõi; TKB",
      "job"
    ],
    [
      "Chất lượng giờ dạy, phương pháp và tổ chức hoạt động học",
      10,
      "GV02",
      "CHUYÊN MÔN",
      "Dự giờ; kiểm tra chuyên môn; kế hoạch bài dạy; sản phẩm học tập",
      "job"
    ],
    [
      "Kiểm tra, đánh giá học sinh đúng quy định",
      7,
      "GV03",
      "CHUYÊN MÔN",
      "Ma trận/đề; điểm; nhận xét; hồ sơ kiểm tra đánh giá",
      "job"
    ],
    [
      "Chất lượng bộ môn và sự tiến bộ của học sinh",
      15,
      "GV04",
      "CHẤT LƯỢNG",
      "Chỉ tiêu đầu năm; kết quả định kỳ; mức tiến bộ; phân tích chất lượng",
      "job"
    ],
    [
      "Hồ sơ chuyên môn, kế hoạch bài dạy, dữ liệu",
      5,
      "GV05",
      "CHUYÊN MÔN",
      "Hồ sơ chuyên môn; dữ liệu ngành; kế hoạch bài dạy",
      "job"
    ],
    [
      "Sinh hoạt chuyên môn, dự giờ, chuyên đề, tự bồi dưỡng",
      5,
      "GV06",
      "PHÁT TRIỂN CHUYÊN MÔN",
      "Biên bản tổ; chuyên đề; chứng nhận/bài thu hoạch bồi dưỡng",
      "job"
    ],
    [
      "Bồi dưỡng học sinh giỏi, phụ đạo học sinh chưa đạt theo phân công",
      5,
      "GV07",
      "CHẤT LƯỢNG",
      "Kế hoạch; danh sách; kết quả bồi dưỡng/phụ đạo",
      "job"
    ],
    [
      "Ứng dụng CNTT, chuyển đổi số, đổi mới chuyên môn",
      4,
      "GV08",
      "ĐỔI MỚI",
      "Học liệu số; LMS; phần mềm; sản phẩm đổi mới",
      "job"
    ],
    [
      "Nhiệm vụ kiêm nhiệm và nhiệm vụ khác được giao",
      5,
      "GV09",
      "NHIỆM VỤ KHÁC",
      "Quyết định/phân công; sản phẩm; báo cáo kết quả",
      "job"
    ],
    [
      "Tiến độ, chất lượng, hiệu quả tổng thể nhiệm vụ",
      4,
      "GV10",
      "HIỆU QUẢ",
      "Bảng giao nhiệm vụ; kết quả hoàn thành; báo cáo",
      "job"
    ]
  ],
  "GVCN": [
    [
      "Thực hiện chương trình và kế hoạch giáo dục",
      7,
      "GVCN01",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch giáo dục; tiến độ chương trình",
      "job"
    ],
    [
      "Chất lượng giờ dạy",
      7,
      "GVCN02",
      "CHUYÊN MÔN CÁ NHÂN",
      "Dự giờ; kiểm tra chuyên môn; kế hoạch bài dạy",
      "job"
    ],
    [
      "Kiểm tra, đánh giá học sinh",
      5,
      "GVCN03",
      "CHUYÊN MÔN CÁ NHÂN",
      "Đề/ma trận; điểm; nhận xét; hồ sơ đánh giá",
      "job"
    ],
    [
      "Chất lượng bộ môn và sự tiến bộ của học sinh",
      12,
      "GVCN04",
      "CHUYÊN MÔN CÁ NHÂN",
      "Chỉ tiêu; kết quả định kỳ; mức tiến bộ của học sinh",
      "job"
    ],
    [
      "Hồ sơ chuyên môn",
      4,
      "GVCN05",
      "CHUYÊN MÔN CÁ NHÂN",
      "Hồ sơ; kế hoạch bài dạy; dữ liệu",
      "job"
    ],
    [
      "Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng",
      4,
      "GVCN06",
      "CHUYÊN MÔN CÁ NHÂN",
      "Biên bản tổ; chuyên đề; bồi dưỡng thường xuyên",
      "job"
    ],
    [
      "Bồi dưỡng HSG, phụ đạo học sinh theo phân công",
      3,
      "GVCN07",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch; kết quả bồi dưỡng/phụ đạo",
      "job"
    ],
    [
      "Đổi mới, chuyển đổi số trong dạy học",
      3,
      "GVCN08",
      "CHUYÊN MÔN CÁ NHÂN",
      "Học liệu số; sản phẩm CNTT; đổi mới phương pháp",
      "job"
    ],
    [
      "Xây dựng và thực hiện kế hoạch chủ nhiệm",
      2,
      "GVCN09",
      "CÔNG TÁC CHỦ NHIỆM",
      "Kế hoạch chủ nhiệm; theo dõi thực hiện",
      "job"
    ],
    [
      "Duy trì sĩ số, chuyên cần, nền nếp lớp",
      3,
      "GVCN10",
      "CÔNG TÁC CHỦ NHIỆM",
      "Sổ theo dõi; sĩ số; chuyên cần; nền nếp",
      "job"
    ],
    [
      "Chất lượng học tập và sự tiến bộ chung của lớp",
      4,
      "GVCN11",
      "CÔNG TÁC CHỦ NHIỆM",
      "Kết quả học tập; so sánh đầu năm/cuối kỳ; HS tiến bộ",
      "job"
    ],
    [
      "Rèn luyện, đạo đức, kỹ năng sống",
      3,
      "GVCN12",
      "CÔNG TÁC CHỦ NHIỆM",
      "Kết quả rèn luyện; hoạt động giáo dục; xử lý vi phạm",
      "job"
    ],
    [
      "Hỗ trợ học sinh có khó khăn hoặc vi phạm",
      2,
      "GVCN13",
      "CÔNG TÁC CHỦ NHIỆM",
      "Hồ sơ hỗ trợ; biên bản; kế hoạch phối hợp",
      "job"
    ],
    [
      "Phối hợp giáo viên bộ môn và cha mẹ học sinh",
      2,
      "GVCN14",
      "CÔNG TÁC CHỦ NHIỆM",
      "Trao đổi; họp CMHS; phối hợp GVBM",
      "job"
    ],
    [
      "Hồ sơ, dữ liệu và báo cáo chủ nhiệm",
      2,
      "GVCN15",
      "CÔNG TÁC CHỦ NHIỆM",
      "Hồ sơ chủ nhiệm; báo cáo; dữ liệu học sinh",
      "job"
    ],
    [
      "Tổ chức hoạt động lớp, hoạt động trải nghiệm",
      2,
      "GVCN16",
      "CÔNG TÁC CHỦ NHIỆM",
      "Kế hoạch; hình ảnh/sản phẩm; kết quả hoạt động",
      "job"
    ],
    [
      "Nhiệm vụ kiêm nhiệm và nhiệm vụ khác được giao",
      5,
      "GVCN17",
      "NHIỆM VỤ KHÁC",
      "Phân công; sản phẩm; báo cáo kết quả",
      "job"
    ]
  ],
  "NHAN_VIEN": [
    [
      "Hoàn thành khối lượng nhiệm vụ theo vị trí việc làm",
      20,
      "NV01",
      "NHIỆM VỤ VỊ TRÍ VIỆC LÀM",
      "Kế hoạch; phân công; sản phẩm công việc",
      "job"
    ],
    [
      "Chất lượng, độ chính xác của hồ sơ/sản phẩm",
      15,
      "NV02",
      "CHẤT LƯỢNG",
      "Hồ sơ; chứng từ; sổ sách; sản phẩm nghiệp vụ",
      "job"
    ],
    [
      "Hoàn thành công việc đúng tiến độ, thời hạn",
      10,
      "NV03",
      "TIẾN ĐỘ",
      "Lịch công tác; thời hạn báo cáo; hồ sơ giao nhận",
      "job"
    ],
    [
      "Thực hiện đúng quy trình, quy định chuyên môn",
      5,
      "NV04",
      "NGHIỆP VỤ",
      "Quy trình; biên bản kiểm tra; hồ sơ nghiệp vụ",
      "job"
    ],
    [
      "Quản lý hồ sơ, tài sản, dữ liệu thuộc lĩnh vực phụ trách",
      5,
      "NV05",
      "QUẢN LÝ",
      "Sổ theo dõi; hồ sơ; dữ liệu; kiểm kê",
      "job"
    ],
    [
      "Tham mưu Ban Giám hiệu trong lĩnh vực phụ trách",
      4,
      "NV06",
      "THAM MƯU",
      "Đề xuất; báo cáo; kết quả tham mưu",
      "job"
    ],
    [
      "Phối hợp với giáo viên và các bộ phận",
      4,
      "NV07",
      "PHỐI HỢP",
      "Kết quả phối hợp; phản hồi công việc",
      "job"
    ],
    [
      "Ứng dụng CNTT, chuyển đổi số",
      3,
      "NV08",
      "ĐỔI MỚI",
      "Phần mềm; dữ liệu số; cải tiến quy trình",
      "job"
    ],
    [
      "Nhiệm vụ đột xuất, nhiệm vụ khác",
      2,
      "NV09",
      "NHIỆM VỤ KHÁC",
      "Phân công; sản phẩm; báo cáo",
      "job"
    ],
    [
      "Hiệu quả tổng thể công việc được giao",
      2,
      "NV10",
      "HIỆU QUẢ",
      "Kết quả cuối cùng; mức độ đáp ứng yêu cầu",
      "job"
    ]
  ],
  "TO_TRUONG": [
    [
      "Thực hiện chương trình và nhiệm vụ giảng dạy",
      6,
      "TT01",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch; tiến độ chương trình",
      "job"
    ],
    [
      "Chất lượng giờ dạy",
      6,
      "TT02",
      "CHUYÊN MÔN CÁ NHÂN",
      "Dự giờ; kiểm tra; kế hoạch bài dạy",
      "job"
    ],
    [
      "Kiểm tra, đánh giá học sinh",
      4,
      "TT03",
      "CHUYÊN MÔN CÁ NHÂN",
      "Đề/ma trận; điểm; nhận xét",
      "job"
    ],
    [
      "Chất lượng bộ môn và sự tiến bộ của học sinh",
      10,
      "TT04",
      "CHUYÊN MÔN CÁ NHÂN",
      "Chỉ tiêu; kết quả; mức tiến bộ",
      "job"
    ],
    [
      "Hồ sơ chuyên môn",
      3,
      "TT05",
      "CHUYÊN MÔN CÁ NHÂN",
      "Hồ sơ; kế hoạch bài dạy; dữ liệu",
      "job"
    ],
    [
      "Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng",
      4,
      "TT06",
      "CHUYÊN MÔN CÁ NHÂN",
      "Biên bản; chuyên đề; bồi dưỡng",
      "job"
    ],
    [
      "Bồi dưỡng HSG, phụ đạo học sinh",
      3,
      "TT07",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch; kết quả theo phân công",
      "job"
    ],
    [
      "Đổi mới, chuyển đổi số",
      4,
      "TT08",
      "CHUYÊN MÔN CÁ NHÂN",
      "Học liệu số; sản phẩm đổi mới",
      "job"
    ],
    [
      "Xây dựng và tổ chức thực hiện kế hoạch tổ",
      4,
      "TT09",
      "QUẢN LÝ TỔ",
      "Kế hoạch tổ; tiến độ; kết quả",
      "job"
    ],
    [
      "Tổ chức sinh hoạt chuyên môn",
      3,
      "TT10",
      "QUẢN LÝ TỔ",
      "Biên bản; nội dung sinh hoạt; sản phẩm",
      "job"
    ],
    [
      "Kiểm tra, hỗ trợ giáo viên trong tổ",
      3,
      "TT11",
      "QUẢN LÝ TỔ",
      "Kế hoạch kiểm tra; góp ý; hỗ trợ chuyên môn",
      "job"
    ],
    [
      "Chất lượng các môn học thuộc tổ phụ trách",
      6,
      "TT12",
      "QUẢN LÝ TỔ",
      "Chỉ tiêu; kết quả; phân tích chất lượng các môn của tổ",
      "job"
    ],
    [
      "Chuyên đề, nghiên cứu bài học",
      2,
      "TT13",
      "QUẢN LÝ TỔ",
      "Chuyên đề; biên bản; sản phẩm nghiên cứu bài học",
      "job"
    ],
    [
      "Tổ chức bồi dưỡng HSG, phụ đạo và nâng chất lượng",
      2,
      "TT14",
      "QUẢN LÝ TỔ",
      "Kế hoạch; phân công; kết quả",
      "job"
    ],
    [
      "Quản lý chương trình, hồ sơ, dữ liệu của tổ",
      2,
      "TT15",
      "QUẢN LÝ TỔ",
      "Hồ sơ tổ; dữ liệu; tiến độ chương trình",
      "job"
    ],
    [
      "Xây dựng đội ngũ, đoàn kết và phối hợp trong tổ",
      2,
      "TT16",
      "QUẢN LÝ TỔ",
      "Phân công; phối hợp; hỗ trợ giáo viên",
      "job"
    ],
    [
      "Tham mưu Ban Giám hiệu",
      1,
      "TT17",
      "QUẢN LÝ TỔ",
      "Đề xuất; báo cáo; kết quả tham mưu",
      "job"
    ],
    [
      "Nhiệm vụ kiêm nhiệm và nhiệm vụ khác",
      5,
      "TT18",
      "NHIỆM VỤ KHÁC",
      "Phân công; sản phẩm; báo cáo",
      "job"
    ]
  ],
  "TO_PHO": [
    [
      "Thực hiện chương trình và nhiệm vụ giảng dạy",
      7,
      "TP01",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch; tiến độ chương trình",
      "job"
    ],
    [
      "Chất lượng giờ dạy",
      7,
      "TP02",
      "CHUYÊN MÔN CÁ NHÂN",
      "Dự giờ; kiểm tra; kế hoạch bài dạy",
      "job"
    ],
    [
      "Kiểm tra, đánh giá học sinh",
      5,
      "TP03",
      "CHUYÊN MÔN CÁ NHÂN",
      "Đề/ma trận; điểm; nhận xét",
      "job"
    ],
    [
      "Chất lượng bộ môn và sự tiến bộ của học sinh",
      11,
      "TP04",
      "CHUYÊN MÔN CÁ NHÂN",
      "Chỉ tiêu; kết quả; mức tiến bộ",
      "job"
    ],
    [
      "Hồ sơ chuyên môn",
      3,
      "TP05",
      "CHUYÊN MÔN CÁ NHÂN",
      "Hồ sơ; kế hoạch bài dạy; dữ liệu",
      "job"
    ],
    [
      "Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng",
      4,
      "TP06",
      "CHUYÊN MÔN CÁ NHÂN",
      "Biên bản; chuyên đề; bồi dưỡng",
      "job"
    ],
    [
      "Bồi dưỡng HSG, phụ đạo học sinh",
      4,
      "TP07",
      "CHUYÊN MÔN CÁ NHÂN",
      "Kế hoạch; kết quả theo phân công",
      "job"
    ],
    [
      "Đổi mới, chuyển đổi số",
      4,
      "TP08",
      "CHUYÊN MÔN CÁ NHÂN",
      "Học liệu số; sản phẩm đổi mới",
      "job"
    ],
    [
      "Thực hiện nhiệm vụ quản lý được phân công",
      4,
      "TP09",
      "QUẢN LÝ TỔ",
      "Phân công; kế hoạch; kết quả",
      "job"
    ],
    [
      "Tham gia điều hành sinh hoạt chuyên môn",
      3,
      "TP10",
      "QUẢN LÝ TỔ",
      "Biên bản; nội dung sinh hoạt",
      "job"
    ],
    [
      "Kiểm tra, hỗ trợ giáo viên theo phân công",
      3,
      "TP11",
      "QUẢN LÝ TỔ",
      "Kiểm tra; góp ý; hỗ trợ chuyên môn",
      "job"
    ],
    [
      "Theo dõi và góp phần nâng chất lượng tổ/lĩnh vực được giao",
      5,
      "TP12",
      "QUẢN LÝ TỔ",
      "Chỉ tiêu; phân tích chất lượng; giải pháp",
      "job"
    ],
    [
      "Chuyên đề, nghiên cứu bài học",
      2,
      "TP13",
      "QUẢN LÝ TỔ",
      "Chuyên đề; biên bản; sản phẩm",
      "job"
    ],
    [
      "Hồ sơ, dữ liệu, báo cáo theo phân công",
      2,
      "TP14",
      "QUẢN LÝ TỔ",
      "Hồ sơ; dữ liệu; báo cáo",
      "job"
    ],
    [
      "Phối hợp với Tổ trưởng và Ban Giám hiệu",
      1,
      "TP15",
      "QUẢN LÝ TỔ",
      "Kết quả phối hợp; báo cáo; tham mưu",
      "job"
    ],
    [
      "Nhiệm vụ kiêm nhiệm và nhiệm vụ khác",
      5,
      "TP16",
      "NHIỆM VỤ KHÁC",
      "Phân công; sản phẩm; báo cáo",
      "job"
    ]
  ],
  "TO_TRUONG_VP": [
    [
      "Xây dựng kế hoạch và tổ chức hoạt động của tổ Văn phòng",
      10,
      "VP01",
      "KẾ HOẠCH",
      "Kế hoạch tháng; lịch công việc; phân công cụ thể",
      "job"
    ],
    [
      "Điều hành, phân công, kiểm tra nhiệm vụ thành viên",
      12,
      "VP02",
      "ĐIỀU HÀNH",
      "Bảng giao việc; biên bản họp tổ; kết quả kiểm tra",
      "job"
    ],
    [
      "Chất lượng thực hiện nhiệm vụ chuyên môn cá nhân",
      15,
      "VP03",
      "CHUYÊN MÔN",
      "Sản phẩm công việc; hồ sơ nghiệp vụ; tiến độ và chất lượng",
      "job"
    ],
    [
      "Chất lượng và tiến độ công việc chung của tổ",
      12,
      "VP04",
      "HIỆU QUẢ TỔ",
      "Báo cáo tiến độ; kết quả nhiệm vụ tổ; công việc đúng hạn",
      "job"
    ],
    [
      "Quản lý hồ sơ, dữ liệu, báo cáo của tổ",
      8,
      "VP05",
      "HỒ SƠ",
      "Hồ sơ tổ; báo cáo; dữ liệu cập nhật",
      "job"
    ],
    [
      "Phối hợp, hỗ trợ thành viên và các phân hiệu",
      6,
      "VP06",
      "PHỐI HỢP",
      "Biên bản phối hợp; phản hồi; kết quả hỗ trợ",
      "job"
    ],
    [
      "Đổi mới, chuyển đổi số và tham mưu giải pháp",
      7,
      "VP07",
      "ĐỔI MỚI",
      "Sáng kiến; quy trình số; đề xuất đã áp dụng",
      "job"
    ]
  ],
  "TO_PHO_VP": [
    [
      "Tham gia xây dựng và thực hiện kế hoạch tổ",
      8,
      "PVP01",
      "KẾ HOẠCH",
      "Kế hoạch; phần việc được phân công; báo cáo",
      "job"
    ],
    [
      "Chất lượng nhiệm vụ chuyên môn cá nhân",
      20,
      "PVP02",
      "CHUYÊN MÔN",
      "Hồ sơ nghiệp vụ; sản phẩm công việc; tiến độ",
      "job"
    ],
    [
      "Theo dõi, đôn đốc nhiệm vụ được phân công",
      12,
      "PVP03",
      "ĐÔN ĐỐC",
      "Lịch nhiệm vụ; kết quả nhắc việc; tiến độ",
      "job"
    ],
    [
      "Kiểm tra, hỗ trợ và phối hợp công việc trong tổ",
      10,
      "PVP04",
      "PHỐI HỢP",
      "Phiếu kiểm tra; biên bản; phản hồi",
      "job"
    ],
    [
      "Quản lý hồ sơ, báo cáo, dữ liệu thuộc nhiệm vụ",
      10,
      "PVP05",
      "HỒ SƠ",
      "Hồ sơ; báo cáo; dữ liệu có đối soát",
      "job"
    ],
    [
      "Ứng dụng CNTT, tham mưu cải tiến công việc",
      5,
      "PVP06",
      "ĐỔI MỚI",
      "Công cụ số; giải pháp cải tiến",
      "job"
    ],
    [
      "Điều hành thay Tổ trưởng và nhiệm vụ được giao",
      5,
      "PVP07",
      "NHIỆM VỤ KHÁC",
      "Phân công/ủy quyền; kết quả thực hiện",
      "job"
    ]
  ],
  "PHT": [
    [
      "Tham mưu, chỉ đạo và quản lý lĩnh vực được phân công",
      25,
      "PHT01",
      "NHIEM_VU",
      "",
      "job"
    ],
    [
      "Tổ chức kiểm tra, giám sát, hỗ trợ chuyên môn và hoạt động giáo dục",
      20,
      "PHT02",
      "NHIEM_VU",
      "",
      "job"
    ],
    [
      "Quản lý hồ sơ, dữ liệu, chuyển đổi số và báo cáo theo lĩnh vực phụ trách",
      15,
      "PHT03",
      "NHIEM_VU",
      "",
      "job"
    ],
    [
      "Phối hợp với Hiệu trưởng, tổ chuyên môn và cha mẹ học sinh trong xử lý công việc",
      10,
      "PHT04",
      "NHIEM_VU",
      "",
      "job"
    ]
  ]
};
