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

/* Pure report calculation, shared by server and isolated demo. */
function reportMonths(from,to){
 if(!/^20\d{2}-(0[1-9]|1[0-2])$/.test(from||'')||!/^20\d{2}-(0[1-9]|1[0-2])$/.test(to||'')||from>to)return [];
 const r=[];let [y,m]=from.split('-').map(Number);
 while(r.length<12){const k=y+'-'+String(m).padStart(2,'0');if(k>to)break;r.push(k);if(k===to)return r;if(++m===13){m=1;y++}}
 return [];
}
function reportStage(a){return ['TT','TP'].includes(a.role)?'team':a.role==='PHT'?'vp':'principal'}
function reportIncludes(a,p){
 if(p.role==='ADMIN'||p.role==='HT')return false;
 if(a.role==='HT')return true;
 if(a.role==='PHT')return p.campus===a.campus&&['GV','GVCN','NV','TT','TP'].includes(p.role);
 if(['TT','TP'].includes(a.role))return p.team===a.team&&['GV','GVCN','NV'].includes(p.role);
 return p.id===a.id&&['GV','GVCN','NV'].includes(a.role)
}
function buildReport(a,staff,forms,months){
 const stage=reportStage(a),peopleMap=new Map(staff.map(p=>[p.id,p])),scoped=staff.filter(p=>reportIncludes(a,p)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'vi'));
 const map=new Map(forms.map(f=>[f.owner+'|'+f.period,f]));
 const rows=scoped.map(p=>({id:p.id,name:p.name,role:p.role,team:p.team,campus:p.campus,active:p.active===undefined?true:!!p.active,months:months.map(month=>{
  const f=map.get(p.id+'|'+month);
  if(f?.legacy){const l=f.legacy,ls=l.levels,role=l.role,member=['GV','GVCN','NV'].includes(role),leader=['TT','TP'].includes(role),applies={team:member,vp:member||leader,principal:true},stepIdx={team:1,vp:2,principal:3},idx=stepIdx[stage];
   const results={self:ls[0]?(ls[0]+(l.derived?.[0]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'};
   for(const step of ['team','vp','principal']){const i=stepIdx[step];results[step]=!applies[step]?'Không áp dụng':ls[i]?(ls[i]+(i===1&&l.derived?.[1]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'}
   return {month,status:ls[idx]?'Đã đánh giá':'Đã duyệt; thiếu dữ liệu cấp',selfScore:l.scores[0],score:member?l.scores[1]:leader?l.scores[2]:l.finalScore,level:ls[idx],reviewer:null,results,legacy:true};
  }
  const r=f?.reviews?.find(x=>x.stage===stage);
  const status=r?'Đã đánh giá':!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':f.status===stage?'Chờ đánh giá':'Chưa đến cấp';
  // Reports deliberately omit private draft/return content and unreached PHT/TT score data.
  const reached=!!r||f?.status===stage||stage==='principal'&&f&&!['draft','return'].includes(f.status);
  const first=reached?f?.reviews?.[0]:null;
  const selfScore=reached&&Array.isArray(f?.scores)?f.scores.reduce((s,n)=>s+Number(n),0):null;
  const score=first&&Number.isFinite(first.score)?first.score:null;
  const applies={team:['GV','GVCN','NV'].includes(p.role),vp:['GV','GVCN','NV','TT','TP'].includes(p.role),principal:true};
  const self=reached&&f?.selfLevel?f.selfLevel:!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':'Chưa đến cấp';
  const results={self};for(const step of ['team','vp','principal'])results[step]=!applies[step]?'Không áp dụng':reached&&f?.reviews?.find(x=>x.stage===step)?.level||'Chưa đánh giá';
  return {month,status,selfScore,score,level:r?.level||null,reviewer:r?peopleMap.get(r.by)?.name||'':null,results};
 })}));
 return {stage,months,rows};
}

const assets={"prod":"<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Đánh giá viên chức | THCS Cao Dương</title><meta name=\"description\" content=\"Hệ thống quản lý, đánh giá viên chức Trường THCS Cao Dương\"><link rel=\"stylesheet\" href=\"styles.css\"></head><body>\n<div class=\"shell\"><aside class=\"sidebar\"><div class=\"brand\"><div class=\"logo\">CD</div><div><strong>THCS CAO DƯƠNG</strong><small>QUẢN TRỊ NHÀ TRƯỜNG</small></div></div><div class=\"side-label\">KHÔNG GIAN LÀM VIỆC</div><nav id=\"nav\"></nav><div class=\"sidebar-bottom\"><span class=\"demo-dot\"></span> Môi trường sử dụng<br><small>Phiên bản 1.0 · DGVC</small></div></aside>\n<main><header class=\"topbar\"><button class=\"menu\" onclick=\"document.body.classList.toggle('menu-open')\" aria-label=\"Mở menu\">☰</button><div><span class=\"crumb\">Quản trị / Đánh giá viên chức</span><div class=\"school-title\">Trường THCS Cao Dương</div></div><div class=\"top-controls\"><label class=\"period-label\">Kỳ đánh giá<select id=\"period\" aria-label=\"Kỳ đánh giá\"></select></label><div class=\"account\"><span class=\"avatar\" id=\"avatar\"></span><label><small>Tài khoản đăng nhập</small><strong id=\"actorName\">Đang xác thực...</strong></label></div><button class=\"button secondary\" onclick=\"reloadData()\" aria-label=\"Làm mới dữ liệu\">Làm mới</button><button class=\"button secondary top-signout\" onclick=\"logoutAccount()\">Đăng xuất</button></div></header>\n<div class=\"content\" id=\"app\"><div class=\"card\">Đang kết nối cơ sở dữ liệu...</div></div><footer>Trường THCS Cao Dương · Hệ thống đánh giá viên chức · Hồ sơ nội bộ</footer></main></div>\n<dialog id=\"dialog\"><div id=\"modal\"></div></dialog><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"printRoot\" aria-hidden=\"true\"></div>\n<script src=\"criteria.js\"></script><script src=\"report-data.js\"></script><script src=\"report-xlsx.js\"></script><script src=\"report-ui.js\"></script><script src=\"prod.js\"></script></body></html>\n","demo":"<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Đánh giá viên chức | THCS Cao Dương</title><meta name=\"description\" content=\"Hệ thống quản lý, đánh giá viên chức Trường THCS Cao Dương\"><link rel=\"stylesheet\" href=\"styles.css\"></head><body>\n<div class=\"shell\"><aside class=\"sidebar\"><div class=\"brand\"><div class=\"logo\">CD</div><div><strong>THCS CAO DƯƠNG</strong><small>QUẢN TRỊ NHÀ TRƯỜNG</small></div></div><div class=\"side-label\">KHÔNG GIAN LÀM VIỆC</div><nav id=\"nav\"></nav><div class=\"sidebar-bottom\"><span class=\"demo-dot\"></span> Môi trường thử nghiệm<br><small>Phiên bản 1.0 · DGVC</small></div></aside>\n<main><header class=\"topbar\"><button class=\"menu\" onclick=\"document.body.classList.toggle('menu-open')\" aria-label=\"Mở menu\">☰</button><div><span class=\"crumb\">Quản trị / Đánh giá viên chức</span><div class=\"school-title\">Trường THCS Cao Dương</div></div><div class=\"top-controls\"><label class=\"period-label\">Kỳ đánh giá<select id=\"period\" aria-label=\"Kỳ đánh giá\"></select></label><div class=\"account\"><span class=\"avatar\" id=\"avatar\"></span><label><small>Tài khoản mô phỏng</small><select id=\"actor\" aria-label=\"Chọn tài khoản kiểm thử\"></select></label></div></div></header>\n<div class=\"content\" id=\"app\"></div><footer>Trường THCS Cao Dương · Hệ thống đánh giá viên chức · Dữ liệu minh họa</footer></main></div>\n<dialog id=\"dialog\"><div id=\"modal\"></div></dialog><div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<div id=\"printRoot\" aria-hidden=\"true\"></div>\n<script src=\"criteria.js\"></script><script src=\"report-data.js\"></script><script src=\"report-xlsx.js\"></script><script src=\"report-ui.js\"></script><script src=\"app.js\"></script></body></html>\n","prodjs":"\"use strict\";\nconst campuses=['Điểm trường chính','Phân hiệu Long Sơn','Phân hiệu Cao Dương','Phân hiệu Tân Thành'];\nconst roles={GV:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NV:'Nhân viên',TT:'Tổ trưởng',TP:'Tổ phó',PHT:'Phó hiệu trưởng',HT:'Hiệu trưởng',ADMIN:'Quản trị viên'};\nlet people=[],serverForms=[],staffAdmin=[],loading=false,historicalResult=null,legacyInfo=null;\nconst statuses={draft:'Bản nháp',team:'Chờ tổ đánh giá',vp:'Chờ PHT đánh giá',principal:'Chờ HT đánh giá',done:'Đã hoàn thành',return:'Đã trả lại'};\nconst levels=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];\nconst legacyCriteria=[['Phẩm chất chính trị, đạo đức, lối sống',10],['Ý thức tổ chức kỷ luật',10],['Tác phong, tinh thần trách nhiệm',10],['Kết quả thực hiện nhiệm vụ được giao',45],['Chất lượng, tiến độ và hiệu quả công việc',15],['Phối hợp, đổi mới và phát triển chuyên môn',10]];\nconst $=id=>document.getElementById(id), E=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst person=id=>people.find(p=>p.id===id), member=p=>['GV','GVCN','NV'].includes(p.role), leader=p=>['TT','TP'].includes(p.role), route=p=>member(p)?['team','vp','principal']:leader(p)?['vp','principal']:p.role==='PHT'?['principal']:[];\nconst sum=a=>a.reduce((x,y)=>x+Number(y),0), scoreFor=f=>f.reviews.find(r=>r.scores)?.score??sum(f.scores);\nconst currentMonth=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh',year:'numeric',month:'2-digit'}).format(new Date());let period=currentMonth,actor=null,view='home',search='',campusFilter='all',statusFilter='all';\nasync function request(path,body){const r=await fetch(path,{method:body===undefined?'GET':'POST',headers:body===undefined?{}:{'Content-Type':'application/json'},...(body===undefined?{}:{body:JSON.stringify(body)}),credentials:'same-origin',cache:'no-store'});let data;try{data=await r.json()}catch{throw Error('Máy chủ chưa sẵn sàng. Vui lòng thử lại.')}if(!r.ok){const e=Error(data.error||'Không thể xử lý yêu cầu.');e.status=r.status;throw e}return data}\nasync function loadState(){const d=await request('/api/state?period='+encodeURIComponent(period));actor=d.actor;people=d.people;serverForms=d.forms;historicalResult=d.historical||null;$('actorName').textContent=actor.name+' · '+roles[actor.role];$('avatar').textContent=actor.role;return d}\nasync function reloadData(){if(loading)return;loading=true;try{await loadState();if(view==='admin')await loadStaff();render();}catch(e){if([401,403,428].includes(e.status)){closeModal();showBlocked(e)}else notify(e.message)}finally{loading=false}}\nfunction showBlocked(err){adminReportResult=null;adminReportTicket++;adminReportCampus='all';selectedStaff.clear();Object.assign(staffDirectory,{group:'all',status:'all',query:''});historicalResult=null;legacyInfo=null;reportResult=null;reportTicket++;reportOwner='';actor=null;people=[];serverForms=[];staffAdmin=[];$('nav').innerHTML='';$('actorName').textContent='Chưa đăng nhập';$('avatar').textContent='';document.body.classList.add('auth-gate');if(err.status===428){showPasswordGate(true);return}$('app').innerHTML='<div class=\"card auth-card\"><div class=\"eyebrow\">Trường THCS Cao Dương</div><h1>Đăng nhập hệ thống</h1><p class=\"sub\">Sử dụng email và mật khẩu của nhà trường.</p><form id=\"loginForm\" class=\"auth-form\"><div class=\"field\"><label for=\"loginEmail\">Email đăng nhập</label><input id=\"loginEmail\" type=\"email\" autocomplete=\"username\" required placeholder=\"Email đã đăng ký\"></div><div class=\"field\"><label for=\"loginPassword\">Mật khẩu</label><input id=\"loginPassword\" type=\"password\" autocomplete=\"current-password\" required maxlength=\"128\"></div><p id=\"authError\" class=\"form-error\" role=\"alert\" hidden></p><button class=\"button\" type=\"submit\" id=\"loginSubmit\">Đăng nhập</button></form><p class=\"sub\">Quên mật khẩu hoặc chưa được cấp? Liên hệ ADMIN để được cấp lại. Nếu chưa tạo mật khẩu, có thể sử dụng tài khoản ChatGPT đã xác minh để tạo mật khẩu lần đầu.</p><a class=\"button secondary\" href=\"/signin-with-chatgpt?return_to=/\" target=\"_top\">Xác minh qua ChatGPT (lần đầu / ADMIN)</a></div>';$('loginForm').onsubmit=async ev=>{ev.preventDefault();if(loading)return;loading=true;$('loginSubmit').disabled=true;try{const r=await request('/api/auth/login',{email:$('loginEmail').value,password:$('loginPassword').value});$('loginPassword').value='';if(r.mustChange){showPasswordGate(true);return}await enterAuthenticated()}catch(e){const el=$('authError');if(el){el.hidden=false;el.textContent=e.message}}finally{loading=false;if($('loginSubmit'))$('loginSubmit').disabled=false}}}\nasync function enterAuthenticated(){await loadState();document.body.classList.remove('auth-gate');view=actor.role==='ADMIN'?'admin':'home';if(view==='admin')await loadStaff();render()}\nfunction passwordFields(requireCurrent){return '<form id=\"passwordForm\" class=\"auth-form\">'+(requireCurrent?'<div class=\"field\"><label for=\"oldPassword\">Mật khẩu hiện tại / mật khẩu tạm thời</label><input id=\"oldPassword\" type=\"password\" autocomplete=\"current-password\" maxlength=\"128\" required></div>':'')+'<div class=\"field\"><label for=\"newPassword\">Mật khẩu mới (ít nhất 8 ký tự)</label><input id=\"newPassword\" type=\"password\" autocomplete=\"new-password\" minlength=\"8\" maxlength=\"128\" required></div><div class=\"field\"><label for=\"confirmPassword\">Nhập lại mật khẩu mới</label><input id=\"confirmPassword\" type=\"password\" autocomplete=\"new-password\" minlength=\"8\" maxlength=\"128\" required></div><p id=\"authError\" class=\"form-error\" role=\"alert\" hidden></p><button id=\"passwordSubmit\" class=\"button\" type=\"submit\">Lưu mật khẩu mới</button></form>'}\nfunction showPasswordGate(temporary){document.body.classList.add('auth-gate');$('app').innerHTML='<div class=\"card auth-card\"><div class=\"eyebrow\">Bảo mật tài khoản</div><h1>Đổi mật khẩu bắt buộc</h1><p class=\"sub\">Mật khẩu tạm thời chỉ dùng để kích hoạt tài khoản. Đổi mật khẩu mới để đánh giá viên chức.</p>'+passwordFields(true)+'<button class=\"button secondary\" onclick=\"logoutAccount()\">Đăng xuất</button></div>';bindPasswordForm(false)}\nfunction openPasswordChange(){if(!actor)return;modal('Tạo / đổi mật khẩu','<p class=\"sub\">Mật khẩu mới tối thiểu 8 ký tự. Không chia sẻ mật khẩu của bạn. Các phiên đăng nhập cũ sẽ hết hiệu lực.</p>'+passwordFields(actor.authMode==='password'));bindPasswordForm(true)}\nfunction bindPasswordForm(inModal){$('passwordForm').onsubmit=async ev=>{ev.preventDefault();if(loading)return;const pw=$('newPassword').value,err=$('authError');if(pw!==$('confirmPassword').value){err.hidden=false;err.textContent='Hai mật khẩu mới không khớp.';return}loading=true;$('passwordSubmit').disabled=true;try{await request('/api/auth/change',{currentPassword:$('oldPassword')?.value||'',password:pw});$('newPassword').value='';$('confirmPassword').value='';if($('oldPassword'))$('oldPassword').value='';if(inModal)closeModal();await enterAuthenticated();notify('Đã lưu mật khẩu mới.')}catch(e){const el=$('authError');if(el){el.hidden=false;el.textContent=e.message}}finally{loading=false;if($('passwordSubmit'))$('passwordSubmit').disabled=false}}}\nasync function logoutAccount(){if(loading)return;loading=true;try{await request('/api/auth/logout',{});window.location.href='/signout-with-chatgpt?return_to=/'}catch(e){notify(e.message)}finally{loading=false}}\nconst criteriaNames={GIAO_VIEN:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NHAN_VIEN:'Nhân viên',TO_TRUONG:'Tổ trưởng chuyên môn',TO_PHO:'Tổ phó chuyên môn',TO_TRUONG_VP:'Tổ trưởng văn phòng',TO_PHO_VP:'Tổ phó văn phòng',PHT:'Phó hiệu trưởng'};\nfunction criteriaKey(p){return p.role==='TT'?(p.team==='Văn phòng'?'TO_TRUONG_VP':'TO_TRUONG'):p.role==='TP'?(p.team==='Văn phòng'?'TO_PHO_VP':'TO_PHO'):({GV:'GIAO_VIEN',GVCN:'GVCN',NV:'NHAN_VIEN',PHT:'PHT'})[p.role]}\nfunction newCriteria(p){return [...criterionGroups.TAT_CA,...(criterionGroups[criteriaKey(p)]||[])].map(r=>[...r])}\nfunction criteriaFor(f,p){return f?(Array.isArray(f.criteriaSnapshot)?f.criteriaSnapshot:legacyCriteria):newCriteria(p)}\nfunction templateName(f,p){return f&&!f.criteriaSnapshot?'Mẫu minh họa cũ':criteriaNames[f?.criteriaKey||criteriaKey(p)]||roles[p.role]}\nfunction criteriaIntro(f,p){return '<div class=\"criteria-intro\"><strong>Bộ tiêu chí: '+E(templateName(f,p))+'</strong><p class=\"sub\">'+(f&&!f.criteriaSnapshot?'Phiếu đã lưu theo mẫu cũ; giữ nguyên điểm và dữ liệu. Tạo phiếu ở kỳ chưa có đánh giá để sử dụng bộ tiêu chí mới.':'30 điểm tiêu chí chung + 70 điểm nhiệm vụ theo vị trí việc làm.')+'</p></div>'}\nfunction sectionRow(row,index,cols){return row[5]&& (index===0||index===5)?'<tr class=\"criteria-section\"><th colspan=\"'+cols+'\">'+(row[5]==='common'?'A. TIÊU CHÍ CHUNG – 30 ĐIỂM':'B. NHIỆM VỤ THEO VỊ TRÍ VIỆC LÀM – 70 ĐIỂM')+'</th></tr>':''}\nfunction labelCell(row){return E(row[0])+(row[3]&&row[5]==='job'?'<small class=\"criterion-category\">'+E(row[3])+'</small>':'')+(row[4]?'<small class=\"criterion-hint\"><b>Minh chứng gợi ý:</b> '+E(row[4])+'</small>':'')}\nlet activeCriteria=legacyCriteria;\nconst now=()=>new Date().toLocaleString('vi-VN');\nfunction all(){return serverForms}\nfunction mine(){return all().find(f=>f.owner===actor.id)}\nfunction canReview(f){const p=person(f.owner);if(!p||p.id===actor.id||!p.active||!actor.active)return false;return f.status==='team'&&leader(actor)&&member(p)&&actor.team===p.team||f.status==='vp'&&actor.role==='PHT'&&actor.campus===p.campus&&(member(p)||leader(p))||f.status==='principal'&&actor.role==='HT'}\nfunction visibility(f){const p=person(f.owner);if(!p)return false;return p.id===actor.id||actor.role==='HT'||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='HT'&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team}\nfunction scopedPeople(){return people.filter(p=>p.active&&p.role!=='HT'&&p.role!=='ADMIN'&&(actor.role==='HT'||p.id===actor.id||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team))}\nfunction visible(){return all().filter(visibility)}\nfunction notify(msg){const inline=$('formError');if($('dialog')?.open&&inline){inline.textContent=msg;inline.hidden=false;inline.scrollIntoView({block:'nearest'});return}$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(notify.t);notify.t=setTimeout(()=>$('toast').style.display='none',3500)}\nconst badge=s=>'<span class=\"badge '+s+'\">'+statuses[s]+'</span>';\nconst navItems=[['home','▦','Tổng quan'],['self','▤','Phiếu tự đánh giá'],['inbox','✓','Phiếu chờ đánh giá'],['records','▱','Danh sách phiếu'],['summary','▥','Tổng hợp kết quả'],['staff','♙','Danh sách nhân sự'],['guide','ⓘ','Quy trình & hướng dẫn']];\nasync function go(v){if(v!==view)selectedStaff.clear();view=v;search='';campusFilter='all';statusFilter='all';document.body.classList.remove('menu-open');if(v==='admin')await loadStaff();render()}\nfunction renderNav(){const n=all().filter(canReview).length;const items=actor.role==='ADMIN'?[]:navItems.filter(([v])=>v!=='self'||actor.role!=='HT').filter(([v])=>v!=='inbox'||!member(actor));if(actor.admin)items.push(['admin','⚙','Quản trị nhân sự'],['adminReport','▥','Báo cáo tháng (ADMIN)']);$('nav').innerHTML=items.map(([v,icon,label])=>'<button class=\"nav-btn '+(v===view?'active':'')+'\" data-nav=\"'+v+'\"><span class=\"nav-icon\">'+icon+'</span>'+label+(v==='inbox'&&n?'<span class=\"nav-count\">'+n+'</span>':'')+'</button>').join('')+(actor.admin?'<a class=\"nav-btn\" href=\"/demo\" target=\"_blank\" rel=\"noopener\"><span class=\"nav-icon\">⚗</span> Kiểm thử</a>':'');document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav));$('nav').insertAdjacentHTML('beforeend','<button class=\"nav-btn\" onclick=\"openPasswordChange()\"><span class=\"nav-icon\">⚿</span> Tạo / đổi mật khẩu</button>')}\nfunction heading(eyebrow,title,sub,action=''){return '<div class=\"page-heading\"><div><div class=\"eyebrow\">'+eyebrow+'</div><h1>'+title+'</h1><p class=\"sub\">'+sub+'</p></div>'+action+'</div>'}\nfunction button(label,action,cls=''){return '<button class=\"button '+cls+'\" onclick=\"'+action+'\">'+label+'</button>'}\nfunction table(fs,bulk=false){if(!fs.length)return '<div class=\"empty\">Không có phiếu phù hợp.</div>';return '<div class=\"table-wrap\"><table class=\"table\"><thead><tr>'+(bulk?'<th class=\"bulk-check\"><input type=\"checkbox\" id=\"bulkAll\" aria-label=\"Chọn tất cả phiếu đang hiển thị\" onchange=\"selectAllBulk(this.checked)\"></th>':'')+'<th>Viên chức</th><th>Phân hiệu / điểm trường</th><th>Điểm tự đánh giá</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>'+fs.map(f=>{const p=person(f.owner);return '<tr>'+(bulk?'<td class=\"bulk-check\"><input type=\"checkbox\" class=\"bulk-option\" value=\"'+E(f.id)+'\" aria-label=\"Chọn '+E(p.name)+'\" onchange=\"updateBulkSelection()\"></td>':'')+'<td><strong>'+E(p.name)+'</strong><small>'+roles[p.role]+' · '+E(p.team)+'</small></td><td>'+campuses[p.campus]+'</td><td><strong>'+sum(f.scores)+'</strong>/100</td><td>'+badge(f.status)+'</td><td><button class=\"link\" onclick=\"openRecord(\\''+f.id+'\\')\">'+(canReview(f)?'Đánh giá':f.owner===actor.id&&['draft','return'].includes(f.status)?'Tiếp tục':'Xem chi tiết')+'</button></td></tr>'}).join('')+'</tbody></table></div>'}\nfunction flows(){return [['Giáo viên / GVCN / Nhân viên','Tự đánh giá','Tổ trưởng / Tổ phó','PHT phụ trách','Hiệu trưởng'],['Tổ trưởng / Tổ phó','Tự đánh giá','PHT phụ trách','Hiệu trưởng'],['Phó hiệu trưởng','Tự đánh giá','Hiệu trưởng']].map(arr=>'<div class=\"flow\"><div class=\"flow-label\">'+arr[0]+'</div>'+arr.slice(1).map((s,i)=> (i?'<span class=\"arrow\">›</span>':'')+'<span class=\"step '+(i===arr.length-2?'final':'')+'\">'+s+'</span>').join('')+'</div>').join('')}\nfunction metric(label,num,small,icon){return '<div class=\"metric\"><div class=\"metric-head\">'+label+'<span class=\"metric-icon\">'+icon+'</span></div><div class=\"number\">'+num+'</div><small>'+small+'</small></div>'}\nfunction home(){const fs=visible(),ps=scopedPeople(),done=fs.filter(f=>f.status==='done').length,queue=all().filter(canReview);return heading('Tổng quan kỳ đánh giá','Xin chào, '+E(actor.name)+'!',roles[actor.role]+' · '+(actor.role==='HT'?'Toàn trường':campuses[actor.campus]),actor.role!=='HT'?button('＋ Phiếu của tôi',\"go('self')\"):button('Xem phiếu chờ duyệt',\"go('inbox')\"))+'<div class=\"notice\"><span>ⓘ</span><div><strong>Hệ thống đánh giá trực tuyến</strong> · Dữ liệu phiếu được lưu tập trung. Chỉ thực hiện nhiệm vụ theo quyền của tài khoản đang đăng nhập.</div></div><div class=\"metrics\">'+metric('Nhân sự thuộc phạm vi',ps.length,'Người cần đánh giá','♙')+metric('Phiếu đã trình',fs.filter(f=>!['draft','return'].includes(f.status)).length,'Trong kỳ đang chọn','▤')+metric('Chờ bạn đánh giá',queue.length,'Cần xử lý','◷')+metric('Đã hoàn thành',done,ps.length?Math.round(done/ps.length*100)+'% nhân sự':'0%','✓')+'</div><div class=\"two\"><div class=\"card\"><div class=\"card-header\"><h2>Quy trình đánh giá</h2><span class=\"tag\">3 luồng</span></div>'+flows()+'</div><div class=\"card\"><div class=\"card-header\"><h2>Tiến độ theo phân hiệu</h2><span class=\"sub\">Đã hoàn thành</span></div>'+campuses.map((c,i)=>{const total=ps.filter(p=>p.campus===i).length,num=fs.filter(f=>f.status==='done'&&person(f.owner).campus===i).length;return '<div class=\"bar-row\"><div class=\"bar-label\"><span>'+c+'</span><strong>'+num+'/'+total+'</strong></div><div class=\"bar\"><i style=\"width:'+(total?100*num/total:0)+'%\"></i></div></div>'}).join('')+'</div></div><div class=\"card\"><div class=\"card-header\"><h2>'+(member(actor)?'Phiếu của tôi':'Phiếu cần xử lý')+'</h2>'+button('Xem tất cả',\"go('records')\",'secondary')+'</div>'+table(member(actor)?fs:queue)+'</div>'}\nfunction listPage(inbox=false){let fs=inbox?all().filter(canReview):visible();return heading('Quản lý phiếu',inbox?'Phiếu chờ đánh giá':'Danh sách phiếu',inbox?'Chỉ hiển thị phiếu đúng thẩm quyền của tài khoản đang chọn.':'Tra cứu phiếu trong phạm vi quản lý.')+'<div class=\"card\"><div class=\"filters\"><input id=\"search\" type=\"search\" placeholder=\"Tìm tên hoặc tổ chuyên môn\" aria-label=\"Tìm kiếm\"><select id=\"campusFilter\"><option value=\"all\">Tất cả phân hiệu</option>'+campuses.map((c,i)=>'<option value=\"'+i+'\">'+c+'</option>').join('')+'</select><select id=\"statusFilter\"><option value=\"all\">Tất cả trạng thái</option>'+Object.entries(statuses).map(([k,v])=>'<option value=\"'+k+'\">'+v+'</option>').join('')+'</select></div><div id=\"listTable\">'+inboxTable(fs,inbox)+'</div></div>'}\nfunction filterList(){const q=$('search').value.toLowerCase(),c=$('campusFilter').value,s=$('statusFilter').value;const fs=(view==='inbox'?all().filter(canReview):visible()).filter(f=>{const p=person(f.owner);return (p.name+' '+p.team).toLowerCase().includes(q)&&(c==='all'||p.campus===+c)&&(s==='all'||f.status===s)});$('listTable').innerHTML=inboxTable(fs,view==='inbox')}\nfunction bulkAllowed(){return ['PHT','HT'].includes(actor?.role)}\nlet bulkBusy=false,bulkSnapshot=null,resetBusy=false,issueBusy=false,issuedList=[],issueDownloaded=false;\nfunction inboxTable(fs,inbox){if(!inbox||!bulkAllowed()||!fs.length)return table(fs);return '<div class=\"bulk-toolbar\"><span id=\"bulkCount\" aria-live=\"polite\">Đã chọn 0/'+fs.length+' phiếu</span><button type=\"button\" class=\"button secondary\" id=\"bulkStart\" onclick=\"openBulkReview()\" disabled>Đánh giá hàng loạt</button><small>Chọn các phiếu cần xử lý; có thể lọc trước khi chọn tất cả.</small></div>'+table(fs,true)}\nfunction bulkChecks(){return [...document.querySelectorAll('#listTable .bulk-option')]}\nfunction selectAllBulk(checked){bulkChecks().forEach(el=>el.checked=checked);updateBulkSelection()}\nfunction updateBulkSelection(){const checks=bulkChecks(),count=checks.filter(el=>el.checked).length;const header=$('bulkAll');if(!header)return;header.checked=count===checks.length&&count>0;header.indeterminate=count>0&&count<checks.length;$('bulkCount').textContent='Đã chọn '+count+'/'+checks.length+' phiếu';$('bulkStart').disabled=!count}\nfunction openBulkReview(){if(!bulkAllowed()||bulkBusy)return;const ids=new Set(bulkChecks().filter(el=>el.checked).map(el=>el.value));const selected=all().filter(f=>ids.has(f.id)&&canReview(f));if(!selected.length)return notify('Chưa chọn phiếu hợp lệ.');bulkSnapshot={period,actor:actor.id,forms:selected.map(f=>({id:f.id,owner:f.owner,version:f.version,first:f.reviews.length===0,scores:f.reviews.length===0?[...f.scores]:null,name:person(f.owner).name,level:f.reviews.at(-1)?.level||f.selfLevel}))};const firstCount=bulkSnapshot.forms.filter(f=>f.first).length;modal('Đánh giá hàng loạt · '+E(period),'<p class=\"notice\">Đang chuẩn bị '+selected.length+' phiếu. Điểm đã chấm ở cấp đầu tiên được giữ nguyên. Xếp loại mặc định lấy từ cấp trước; kiểm tra và điều chỉnh từng người trước khi xác nhận.</p><div class=\"field\"><label for=\"bulkComment\">Nhận xét chung (bắt buộc nếu không nhập nhận xét riêng)</label><textarea id=\"bulkComment\" placeholder=\"Nhập nhận xét áp dụng cho những phiếu không có nhận xét riêng\"></textarea></div>'+(firstCount?'<div class=\"notice\"><label><input type=\"checkbox\" id=\"bulkCopyConfirm\"> Tôi đồng ý lấy điểm tự chấm của '+firstCount+' phiếu mà tôi là cấp chấm đầu tiên. Phiếu cần chỉnh từng tiêu chí hãy đánh giá riêng.</label></div>':'')+'<div class=\"table-wrap\"><table class=\"table bulk-review-table\"><thead><tr><th>Viên chức</th><th>Điểm sử dụng</th><th>Xếp loại</th><th>Nhận xét riêng (nếu cần)</th></tr></thead><tbody>'+selected.map((f,i)=>{const p=person(f.owner);return '<tr><td><strong>'+E(p.name)+'</strong><small>'+E(roles[p.role])+' · '+E(campuses[p.campus])+'</small></td><td><strong>'+scoreFor(f)+'/100</strong><small>'+(f.reviews.length?'Điểm cấp chấm đầu tiên':'Lấy điểm tự chấm')+'</small></td><td><select id=\"bulkLevel'+i+'\" aria-label=\"Xếp loại '+E(p.name)+'\">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></td><td><textarea id=\"bulkComment'+i+'\" aria-label=\"Nhận xét riêng '+E(p.name)+'\" rows=\"2\" placeholder=\"Dùng nhận xét chung\"></textarea></td></tr>'}).join('')+'</tbody></table></div><div class=\"actions\"><button type=\"button\" class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button type=\"button\" class=\"button\" id=\"bulkSubmit\" onclick=\"submitBulkReview()\">'+(actor.role==='HT'?'Xác nhận duyệt cuối':'Xác nhận và trình Hiệu trưởng')+' · '+selected.length+' phiếu</button></div><p id=\"bulkProgress\" role=\"status\" aria-live=\"polite\"></p>')}\nfunction collectBulkReview(){if(!bulkSnapshot||bulkSnapshot.period!==period||bulkSnapshot.actor!==actor.id||!bulkAllowed())return null;const comment=$('bulkComment').value.trim(),forms=bulkSnapshot.forms; if(forms.some(f=>f.first)&&!$('bulkCopyConfirm')?.checked){notify('Vui lòng xác nhận lấy điểm tự chấm cho các phiếu cần chấm trực tiếp.');return null}const payloads=forms.map((f,i)=>({...f,comment:$('bulkComment'+i).value.trim()||comment,level:$('bulkLevel'+i).value}));if(payloads.some(f=>!f.comment||!levels.includes(f.level))){notify('Mỗi phiếu phải có nhận xét và xếp loại hợp lệ.');return null}return payloads}\nfunction renderBulkResult(ok,failed){bulkSnapshot=null;$('modal').innerHTML='<div class=\"modal-head\"><h2>Kết quả đánh giá hàng loạt</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div><div class=\"modal-body\"><p class=\"notice\">Đã xử lý thành công '+ok+' phiếu; '+failed.length+' phiếu chưa xác nhận thành công.</p>'+(failed.length?'<p>Kiểm tra lại các phiếu sau trong danh sách chờ trước khi thực hiện lại:</p><ul>'+failed.map(f=>'<li><strong>'+E(f.name)+'</strong>: '+E(f.error)+'</li>').join('')+'</ul>':'<p>Tất cả các phiếu đã được chuyển theo đúng thẩm quyền.</p>')+'<div class=\"actions\"><button class=\"button\" onclick=\"closeModal()\">Đóng</button></div></div>'}\nasync function submitBulkReview(){if(loading||bulkBusy)return;const payloads=collectBulkReview();if(!payloads)return;const batchPeriod=bulkSnapshot.period;bulkBusy=true;loading=true;const submit=$('bulkSubmit');submit.disabled=true;let ok=0;const failed=[];try{for(let i=0;i<payloads.length;i++){const f=payloads[i];$('bulkProgress').textContent='Đang xử lý '+(i+1)+'/'+payloads.length+' phiếu…';try{await request('/api/review',{owner:f.owner,period:batchPeriod,version:f.version,approve:true,comment:f.comment,level:f.level,scores:f.scores});ok++}catch(e){failed.push({name:f.name,error:e.message})}}try{await loadState();render()}catch(e){failed.push({name:'Làm mới danh sách',error:e.message})}renderBulkResult(ok,failed)}finally{bulkBusy=false;loading=false}}\nfunction selfPage(){if(historicalResult){const r=historicalResult;return heading('Cá nhân','Kết quả đánh giá lịch sử','Kỳ '+E(period)+' · Hồ sơ được chuyển từ hệ thống Google Apps Script')+'<div class=\"card\"><h2>Đã phê duyệt – chỉ xem</h2><p>Kết quả cuối: <strong>'+E(r.levels[3])+'</strong></p><p>Điểm cuối: '+E(r.finalScore??'Thiếu dữ liệu nguồn')+'</p><p>Không phải phiếu chi tiết. Các kết quả từ điểm gốc được ghi chú riêng.</p><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>Tự đánh giá</th><th>Tổ đánh giá</th><th>PHT đánh giá</th><th>HT đánh giá</th></tr></thead><tbody><tr>'+r.levels.map((l,i)=>'<td>'+E(l?l+(i<2&&r.derived?.[i]?' (từ điểm gốc)':''):(i===1&&!['GV','GVCN','NV'].includes(r.role)||i===2&&r.role==='PHT'?'Không áp dụng':'Thiếu dữ liệu nguồn'))+'</td>').join('')+'</tr></tbody></table></div>'+'</div>'}const f=mine();if(!f)return heading('Cá nhân','Phiếu tự đánh giá','Tạo phiếu cho kỳ '+period)+ '<div class=\"card\"><h2>Chưa có phiếu đánh giá</h2><p class=\"sub\" style=\"margin:12px 0\">Hoàn thành nội dung tự đánh giá trước khi trình cấp có thẩm quyền.</p>'+button('Tạo phiếu mới',\"openSelf()\")+'</div>';return heading('Cá nhân','Phiếu tự đánh giá','Theo dõi và hoàn thiện phiếu của bạn')+'<div class=\"card\"><div class=\"card-header\"><h2>'+E(actor.name)+'</h2>'+badge(f.status)+'</div>'+table([f])+'</div>'}\nfunction summary(){return reportPage()}\nasync function fetchReportData(months){return request('/api/report?from='+encodeURIComponent(months[0])+'&to='+encodeURIComponent(months.at(-1)))}\nfunction staff(){return heading('Tổ chức','Danh sách nhân sự','Danh sách nhân sự theo quyền quản lý hiện tại.')+'<div class=\"card\"><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>Họ và tên (mẫu)</th><th>Chức vụ</th><th>Tổ chuyên môn</th><th>Đơn vị</th></tr></thead><tbody>'+scopedPeople().map(p=>'<tr><td><strong>'+E(p.name)+'</strong></td><td>'+roles[p.role]+'</td><td>'+E(p.team)+'</td><td>'+campuses[p.campus]+'</td></tr>').join('')+'</tbody></table></div></div>'}\nfunction guide(){return heading('Nghiệp vụ','Quy trình & hướng dẫn','Phân định trách nhiệm theo từng chức vụ.')+'<div class=\"card\">'+flows()+'</div><div class=\"card\"><h2>Phân quyền xử lý phiếu</h2><div class=\"record-section role-card\"><h3>Tổ trưởng / Tổ phó</h3><p>Đánh giá thành viên toàn tổ, không giới hạn phân hiệu; phiếu của chính mình trình PHT phụ trách.</p></div><div class=\"record-section role-card\"><h3>Phó hiệu trưởng</h3><p>Nhận phiếu do tổ chuyển thuộc phân hiệu quản lý; đánh giá trực tiếp tổ trưởng, tổ phó của phân hiệu. Tự đánh giá và trình Hiệu trưởng.</p></div><div class=\"record-section role-card\"><h3>Hiệu trưởng</h3><p>Đánh giá cuối cùng các phiếu đã qua cấp có thẩm quyền. Chấm điểm trực tiếp đối với phiếu PHT.</p></div><p class=\"notice\">Mỗi vị trí việc làm có bộ tiêu chí 100 điểm riêng (30 điểm chung, 70 điểm nhiệm vụ), lấy từ bảng TIEU_CHI của hồ sơ nhà trường. Cấp chấm đầu tiên chấm điểm; các cấp tiếp theo nhận xét và xếp loại. Dữ liệu dùng chung; tài khoản và quyền được xác thực ở máy chủ.</p></div><div class=\"card\"><h2>Cơ cấu nhà trường</h2><div class=\"campus-grid\" style=\"margin-top:15px\">'+campuses.map(c=>'<div class=\"campus\"><strong>'+c+'</strong><span class=\"sub\">Quản lý theo phân công của Ban giám hiệu</span></div>').join('')+'</div></div>'}\nfunction render(){if(!actor)return;renderNav();$('avatar').textContent=actor.role;$('app').innerHTML=({home,self:selfPage,inbox:()=>listPage(true),records:()=>listPage(),summary,staff,guide,admin:adminPage,adminReport:adminReportPage}[view]||home)();if(['records','inbox'].includes(view)){['search','campusFilter','statusFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',filterList))}if(view==='summary')refreshReport();if(view==='adminReport'&&actor.admin)refreshAdminReport();if(view==='admin'&&actor.admin)updateStaffSelection()}\nfunction modal(title,body){$('modal').innerHTML='<div class=\"modal-head\"><h2>'+title+'</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div><div class=\"modal-body\"><div id=\"formError\" class=\"form-error\" role=\"alert\" hidden></div>'+body+'</div>';$('dialog').showModal()}\nfunction closeModal(){if(bulkBusy||resetBusy||issueBusy)return;if(issuedList.length&&!issueDownloaded&&!confirm('Chưa tải danh sách mật khẩu. Đóng sẽ mất dữ liệu mật khẩu tạm thời. Bạn có chắc chắn?'))return;issuedList=[];issueDownloaded=false;$('dialog').close();bulkSnapshot=null;$('modal').innerHTML=''}\n$('dialog').addEventListener('cancel',e=>{if(bulkBusy||resetBusy||issueBusy||(issuedList.length&&!issueDownloaded))e.preventDefault();else{issuedList=[];issueDownloaded=false;bulkSnapshot=null;$('modal').innerHTML=''}});\nconst options=val=>levels.map(l=>'<option '+(val===l?'selected':'')+'>'+l+'</option>').join('');\nfunction scoreFields(scores,criteria){activeCriteria=criteria;return '<div class=\"table-wrap\"><table class=\"table\" style=\"min-width:400px\"><thead><tr><th>Tiêu chí đánh giá</th><th>Tối đa</th><th>Điểm</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,3)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td><input class=\"score-input\" aria-label=\"'+E(c)+'\" type=\"number\" min=\"0\" max=\"'+max+'\" step=\"1\" required value=\"'+(scores[i]??0)+'\" oninput=\"updateScore()\"></td></tr>'}).join('')+'</tbody></table></div><div class=\"score-box\"><span>Tổng điểm</span><strong id=\"scoreTotal\">'+sum(scores)+' / 100</strong></div>'}\nfunction updateScore(){const inputs=[...document.querySelectorAll('.score-input')];$('scoreTotal').textContent=inputs.some(x=>x.value===''||!x.checkValidity())?'Điểm chưa hợp lệ':sum(inputs.map(x=>+x.value))+' / 100';}\nfunction copySelfScores(id){const f=all().find(x=>x.id===id);if(!f||!canReview(f)||f.reviews.length!==0)return;const inputs=[...$('dialog').querySelectorAll('.score-input')];if(inputs.length!==f.scores.length)return notify('Bộ tiêu chí không khớp.');inputs.forEach((el,i)=>el.value=String(f.scores[i]));updateScore();if($('formError'))$('formError').hidden=true}\nfunction readScores(){const inputs=[...document.querySelectorAll('.score-input')];const invalid=inputs.find(x=>!x.checkValidity()||x.value==='');if(inputs.length!==activeCriteria.length||invalid){notify('Điểm phải là số nguyên trong giới hạn từng tiêu chí.');invalid?.focus();return null}return inputs.map(x=>+x.value)}\nfunction openSelf(){if(historicalResult){go('self');return}if(actor.role==='HT')return;const f=mine();if(f&&!['draft','return'].includes(f.status))return openRecord(f.id);const criteria=criteriaFor(f,actor);modal('Phiếu tự đánh giá · '+period,'<div class=\"detail-grid\"><div><small>Viên chức</small><strong>'+E(actor.name)+'</strong></div><div><small>Đơn vị</small><strong>'+campuses[actor.campus]+'</strong></div></div>'+criteriaIntro(f,actor)+scoreFields(f?.scores||criteria.map(()=>0),criteria)+'<div class=\"field\"><label for=\"strength\">Ưu điểm, kết quả nổi bật</label><textarea id=\"strength\">'+E(f?.strength||'')+'</textarea></div><div class=\"field\"><label for=\"weakness\">Hạn chế, biện pháp khắc phục</label><textarea id=\"weakness\">'+E(f?.weakness||'')+'</textarea></div><div class=\"field\"><label for=\"level\">Tự xếp loại</label><select id=\"level\">'+options(f?.selfLevel||levels[1])+'</select></div><div class=\"actions\">'+(f?button('Xuất PDF phiếu đã lưu',\"printRecord('\"+f.id+\"')\",'secondary'):'')+button('Lưu nháp','saveSelf(false)','secondary')+button('Trình đánh giá','saveSelf(true)')+'</div>')}\nasync function saveSelf(submit){const scores=readScores();if(!scores)return;const strength=$('strength').value.trim(),weakness=$('weakness').value.trim();if(submit&&(!strength||!weakness)){notify('Vui lòng nhập ưu điểm và hạn chế trước khi trình.');return}if(loading)return;loading=true;try{await request('/api/self',{period,version:mine()?.version||0,scores,strength,weakness,selfLevel:$('level').value,submit});closeModal();await loadState();render();notify(submit?'Đã trình phiếu đến đúng cấp đánh giá.':'Đã lưu phiếu nháp.')}catch(e){notify(e.message)}finally{loading=false}}\nfunction openRecord(id){const f=all().find(x=>x.id===id);if(!f||!visibility(f))return;if(f.owner===actor.id&&['draft','return'].includes(f.status))return openSelf();const p=person(f.owner),criteria=criteriaFor(f,p),review=canReview(f),first=f.reviews.length===0,editing=review&&first,stageLabel=member(p)?'Tổ chấm':leader(p)?'PHT chấm':'HT chấm',target=f.status==='team'?'PHT phụ trách '+campuses[p.campus]:f.status==='vp'?'Hiệu trưởng':'Hoàn thành đánh giá';activeCriteria=criteria;const details='<div class=\"detail-grid\"><div><small>Viên chức</small><strong>'+E(p.name)+'</strong></div><div><small>Chức vụ</small><strong>'+roles[p.role]+'</strong></div><div><small>Tổ</small>'+E(p.team)+'</div><div><small>Đơn vị</small>'+campuses[p.campus]+'</div></div>'+badge(f.status)+criteriaIntro(f,p)+'<div class=\"record-section\"><h3>I. Kết quả tự đánh giá</h3><div class=\"score-box\"><span>'+E(f.selfLevel)+'</span><strong>'+sum(f.scores)+' / 100</strong></div><div class=\"table-wrap\"><table class=\"table\" style=\"min-width:350px\"><thead><tr><th>Tiêu chí</th><th>Tối đa</th><th>Tự chấm</th><th>'+stageLabel+'</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,4)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td>'+f.scores[i]+'</td><td>'+(editing?'<input class=\"score-input\" aria-label=\"'+stageLabel+': '+E(c)+'\" type=\"number\" min=\"0\" max=\"'+max+'\" step=\"1\" required value=\"'+f.scores[i]+'\" oninput=\"updateScore()\">':(f.reviews[0]?.scores?.[i]??'—'))+'</td></tr>'}).join('')+'</tbody></table></div>'+(editing?'<div class=\"score-box\"><span>Tổng điểm '+stageLabel.toLowerCase()+'</span><strong id=\"scoreTotal\">'+sum(f.scores)+' / 100</strong></div><div class=\"actions\">'+button('Lấy điểm tự chấm',\"copySelfScores('\"+id+\"')\",'secondary')+'</div>':'')+'<h3 style=\"margin-top:15px\">Ưu điểm</h3><p>'+E(f.strength)+'</p><h3 style=\"margin-top:15px\">Hạn chế</h3><p>'+E(f.weakness)+'</p></div><div class=\"record-section\"><h3>II. Kết quả đánh giá các cấp</h3>'+ (f.reviews.length?f.reviews.map(r=>'<div class=\"record-section role-card\"><strong>'+E(person(r.by).name)+'</strong> · '+roles[person(r.by).role]+'<p>'+E(r.level)+(r.score!==undefined?' · '+r.score+'/100':'')+'</p><p>'+E(r.comment)+'</p></div>').join(''):'<p class=\"sub\">Chưa có đánh giá của cấp trên.</p>')+'</div>';\nconst form=review?'<div class=\"record-section\"><h3>III. Ý kiến đánh giá của '+E(actor.name)+'</h3>'+(first?'':'<div class=\"score-box\"><span>Điểm đã chấm ở cấp đầu tiên</span><strong>'+scoreFor(f)+' / 100</strong></div>')+'<div class=\"field\"><label for=\"reviewLevel\">Xếp loại</label><select id=\"reviewLevel\">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></div><div class=\"field\"><label for=\"comment\">Nhận xét / lý do trả lại (bắt buộc)</label><textarea id=\"comment\" placeholder=\"Nhập nhận xét...\" required></textarea></div><p class=\"sub\">Nơi nhận tiếp theo: <strong>'+E(target)+'</strong></p><div class=\"actions\">'+button('Trả lại phiếu',\"reviewForm('\"+id+\"',false)\",'danger')+button(f.status==='principal'?'Duyệt kết quả cuối cùng':f.status==='team'?'Lưu và trình PHT':'Lưu và trình Hiệu trưởng',\"reviewForm('\"+id+\"',true)\")+'</div></div>':'';\nconst history='<div class=\"record-section\"><h3>Lịch sử xử lý</h3><div class=\"timeline\">'+f.history.map(h=>'<div class=\"timeline-item\"><strong>'+E(h.action)+'</strong><small>'+E(person(h.by).name)+' · '+E(h.at)+'</small></div>').join('')+'</div></div>';\nmodal('Phiếu đánh giá viên chức · '+period,details+form+history+'<div class=\"actions\">'+button('Xuất PDF phiếu đã lưu',\"printRecord('\"+id+\"')\",'secondary')+'</div>')}\nconst stageTitle={team:'Tổ trưởng/Tổ phó',vp:'Phó hiệu trưởng',principal:'Hiệu trưởng'};\nfunction printMarkup(f){\n  const p=person(f.owner),criteria=criteriaFor(f,p),steps=route(p),first=f.reviews.find(r=>r.stage===steps[0]),final=f.reviews.find(r=>r.stage==='principal'),max=sum(criteria.map(c=>c[1]));\n  const firstTitle=steps[0]==='team'?'Tổ chấm':steps[0]==='vp'?'PHT chấm':'HT chấm';\n  const totalFirst=Array.isArray(first?.scores)?sum(first.scores):'—';\n  const [year,month]=String(f.period||period).split('-');\n  const present=x=>x===null||x===undefined||x===''?'—':E(x);\n  const reviewSections=steps.map((stage,i)=>{\n    const r=f.reviews.find(x=>x.stage===stage), reviewer=r?person(r.by):null;\n    return '<section class=\"pdf-section\"><h3>'+['III','IV','V'][i]+'. Kết quả đánh giá của '+stageTitle[stage]+'</h3>'+\n      '<p><b>Người đánh giá:</b> '+(reviewer?E(reviewer.name)+' ('+E(roles[reviewer.role])+')':'Chưa đánh giá')+'</p>'+\n      (i===0?'<p><b>Tổng điểm:</b> '+present(r?.score!==undefined?r.score:totalFirst)+(totalFirst==='—'?'':' / '+max)+'</p>':'')+\n      '<p><b>Nhận xét:</b></p><p class=\"pdf-note\">'+present(r?.comment)+'</p>'+\n      '<p><b>Xếp loại:</b> '+present(r?.level)+'</p></section>';\n  }).join('');\n  const signaturePeople=[{label:'Người tự đánh giá',name:p.name},...steps.map(stage=>{\n    const r=f.reviews.find(x=>x.stage===stage),who=r?person(r.by):null;\n    return {label:who?roles[who.role]:stageTitle[stage],name:who?.name||''};\n  })];\n  return '<article class=\"pdf-page\"><header class=\"pdf-header\"><div>UBND XÃ CAO DƯƠNG<br><span>TRƯỜNG THCS CAO DƯƠNG</span><div class=\"pdf-rule\"></div></div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b><div class=\"pdf-rule\"></div></div></header>'+\n    '<h1>PHIẾU ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC</h1><p class=\"pdf-period\">Tháng '+Number(month)+' năm '+E(year)+'</p>'+\n    '<p class=\"pdf-demo\">TRẠNG THÁI: '+E(statuses[f.status])+'</p>'+\n    '<div class=\"pdf-info\"><p><b>Họ và tên:</b> '+E(p.name)+'</p><p><b>Chức vụ:</b> '+E(roles[p.role])+'</p><p><b>Tổ:</b> '+E(p.team)+'</p><p><b>Đơn vị công tác:</b> '+E(campuses[p.campus])+'</p></div><p><b>Bộ tiêu chí:</b> '+E(templateName(f,p))+'</p>'+\n    '<section class=\"pdf-section\"><h3>I. Nội dung và kết quả chấm điểm</h3><table class=\"pdf-table\"><thead><tr><th>STT</th><th>Tiêu chí đánh giá</th><th>Điểm tối đa</th><th>Tự chấm</th><th>'+firstTitle+'</th></tr></thead><tbody>'+\n    criteria.map((row,i)=>{const [label,limit]=row;return sectionRow(row,i,5)+'<tr><td>'+(i+1)+'</td><td>'+E(label)+'</td><td>'+limit+'</td><td>'+present(f.scores[i])+'</td><td>'+present(first?.scores?.[i])+'</td></tr>'}).join('')+\n    '<tr class=\"pdf-total\"><td colspan=\"2\">Tổng điểm</td><td>'+max+'</td><td>'+sum(f.scores)+'</td><td>'+present(totalFirst)+'</td></tr></tbody></table></section>'+\n    '<section class=\"pdf-section\"><h3>II. Kết quả tự đánh giá</h3><p><b>Ưu điểm, kết quả nổi bật:</b></p><p class=\"pdf-note\">'+present(f.strength)+'</p><p><b>Hạn chế, biện pháp khắc phục:</b></p><p class=\"pdf-note\">'+present(f.weakness)+'</p><p><b>Tổng điểm tự đánh giá:</b> '+sum(f.scores)+' / '+max+'</p><p><b>Tự xếp loại:</b> '+present(f.selfLevel)+'</p></section>'+\n    reviewSections+'<section class=\"pdf-section pdf-final\"><h3>Kết quả xếp loại cuối cùng</h3><p><b>Điểm đánh giá:</b> '+(totalFirst==='—'?'Chưa chấm':present(totalFirst)+' / '+max)+'</p><p><b>Xếp loại:</b> '+(f.status==='done'&&final?present(final.level):'Chưa được Hiệu trưởng phê duyệt')+'</p></section>'+\n    '<section class=\"pdf-signatures\" style=\"--sign-count:'+signaturePeople.length+'\">'+signaturePeople.map(s=>'<div><b>'+E(s.label)+'</b><p>(Ký, ghi rõ họ tên)</p><div class=\"pdf-sign-space\"></div><strong>'+E(s.name||'')+'</strong></div>').join('')+'</section></article>';\n}\nfunction printRecord(id){\n  const f=all().find(x=>x.id===id);if(!f||!visibility(f)){notify('Không tìm thấy phiếu hoặc không có quyền xuất.');return;}\n  const root=$('printRoot'),dlg=$('dialog');root.innerHTML=printMarkup(f);\n  // Print from the ordinary document flow, not the scrollable top-layer dialog.\n  const wasOpen=dlg.open;if(wasOpen)dlg.close();\n  const oldTitle=document.title;document.title='Phieu_danh_gia_'+person(f.owner).name+'_'+f.period;\n  try{window.print()}finally{document.title=oldTitle;if(wasOpen&&!dlg.open)dlg.showModal();}\n}\n\nasync function reviewForm(id,approve){const f=all().find(x=>x.id===id);if(!f||!canReview(f))return;const comment=$('comment').value.trim();if(!comment){notify('Vui lòng nhập nhận xét hoặc lý do trả lại.');$('comment').focus();return}const scores=approve&&f.reviews.length===0?readScores():null;if(approve&&f.reviews.length===0&&!scores)return;if(loading)return;loading=true;try{await request('/api/review',{owner:f.owner,period,version:f.version,approve,comment,level:$('reviewLevel').value,scores});closeModal();await loadState();render();notify(approve?'Đã lưu và chuyển phiếu theo đúng thẩm quyền.':'Đã trả lại phiếu cho cá nhân hoàn thiện.')}catch(e){notify(e.message)}finally{loading=false}}\nfunction exportCSV(){const rows=[['Họ tên','Chức vụ','Tổ','Đơn vị','Kỳ','Điểm tự chấm','Điểm cấp chấm đầu tiên','Trạng thái','Xếp loại cuối cùng'],...visible().map(f=>{const p=person(f.owner);return[p.name,roles[p.role],p.team,campuses[p.campus],period,sum(f.scores),f.reviews[0]?.score??'',statuses[f.status],f.status==='done'?f.reviews.at(-1).level:'']})];const csv='\\uFEFF'+rows.map(r=>r.map(v=>'\"'+String(v).replaceAll('\"','\"\"')+'\"').join(',')).join('\\r\\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='DGVC_'+period+'.csv';a.click();URL.revokeObjectURL(url)}\n\nconst selectedStaff=new Set();\nconst staffGroups={\n  NV:{label:'Nhân viên',roles:['NV']},\n  GV:{label:'Giáo viên',roles:['GV']},\n  GVCN:{label:'Giáo viên chủ nhiệm (GVCN)',roles:['GVCN']},\n  TTTP:{label:'Tổ trưởng / Tổ phó (TT/TP)',roles:['TT','TP']},\n  BGH:{label:'Ban giám hiệu (BGH)',roles:['HT','PHT']}\n};\nconst staffDirectory={group:'all',status:'all',query:''};\nasync function loadStaff(){if(!actor?.admin)return;try{const r=await request('/api/admin/staff');staffAdmin=r.staff;const eligible=new Set(staffAdmin.filter(canSelectStaff).map(p=>p.id));for(const id of selectedStaff)if(!eligible.has(id))selectedStaff.delete(id);legacyInfo=await request('/api/admin/legacy-status')}catch(e){notify(e.message)}}\nfunction adminPage(){if(!actor.admin)return '<div class=\"card\">Không có quyền.</div>';const active=staffAdmin.filter(p=>p.active&&p.role!=='ADMIN').length,blocked=staffAdmin.filter(p=>!p.active&&!p.archived_at&&p.role!=='ADMIN').length;return heading('Quản trị','Quản lý tài khoản','Phân quyền theo email đã đăng ký; người dùng không được tự đổi chức vụ.','<div class=\"actions\">'+button('Cấp mật khẩu hàng loạt','openBulkIssue()')+button('Thêm nhân sự',\"openStaff('')\",'secondary')+'</div>')+'<div class=\"card\"><h2>Đồng bộ kết quả từ hệ thống cũ</h2><p>Đã lưu '+E(legacyInfo?.total??0)+' / '+E(legacyInfo?.expected??306)+' kết quả lịch sử. 2 hồ sơ cần xác minh nhân sự; không ghi đè phiếu thật.</p><p>'+E((legacyInfo?.periods||[]).map(r=>r.period+': '+r.count+' phiếu').join(' · '))+'</p>'+button('Kiểm tra đồng bộ','reloadData()','secondary')+'</div><div class=\"notice\">Tích chọn các tài khoản đang hoạt động để cấp lại mật khẩu cùng lúc. Mật khẩu được hiển thị một lần, hết hạn sau 7 ngày và phải đổi khi đăng nhập. Không gửi mật khẩu tự động.</div><div class=\"metrics\">'+metric('Nhân sự nguồn',staffAdmin.filter(p=>p.role!=='ADMIN'&&!p.archived_at).length,'Theo hồ sơ đã nhập','♙')+metric('Đủ điều kiện tài khoản',active,'Email hợp lệ và chức vụ đã gán','✓')+metric('Cần xác minh',blocked,'Tạm khóa','!')+metric('Đã liên kết đăng nhập',staffAdmin.filter(p=>p.linked).length,'Tài khoản xác thực','◷')+'</div>'+staffGroupSummary()+staffDirectoryCard()}\nfunction staffGroupSummary(){\n  const current=staffAdmin.filter(p=>!p.archived_at);\n  const rows=Object.entries(staffGroups).map(([id,group])=>{\n    const members=current.filter(p=>group.roles.includes(p.role));\n    const active=members.filter(p=>p.active).length;\n    return '<tr><th scope=\"row\"><button type=\"button\" class=\"link staff-group-choice\" data-group=\"'+id+'\" aria-controls=\"adminTable\" aria-pressed=\"'+(staffDirectory.group===id)+'\" onclick=\"chooseStaffGroup(this.dataset.group)\">'+E(group.label)+'</button></th>'+\n      '<td>'+members.length+'</td><td>'+active+'</td><td>'+(members.length-active)+'</td></tr>';\n  }).join('');\n  return '<section class=\"card\" aria-labelledby=\"staffGroupSummaryTitle\"><div class=\"card-header\"><h2 id=\"staffGroupSummaryTitle\">Tổng hợp nhân sự theo chức vụ</h2>'+\n    '<button type=\"button\" class=\"button secondary staff-group-choice\" data-group=\"all\" aria-controls=\"adminTable\" aria-pressed=\"'+(staffDirectory.group==='all')+'\" onclick=\"chooseStaffGroup(this.dataset.group)\">Tất cả chức vụ</button></div>'+\n    '<div class=\"table-wrap\"><table class=\"table staff-group-table\"><thead><tr><th scope=\"col\">Nhóm chức vụ</th><th scope=\"col\">Tổng số hiện tại</th><th scope=\"col\">Hoạt động</th><th scope=\"col\">Tạm khóa</th></tr></thead><tbody>'+rows+'</tbody></table></div></section>';\n}\nfunction staffDirectoryRows(){\n  const {group,status,query}=staffDirectory;\n  const groupRoles=staffGroups[group]?.roles;\n  const term=query.trim().toLocaleLowerCase('vi');\n  return staffAdmin.filter(p=>{\n    if(groupRoles&&!groupRoles.includes(p.role))return false;\n    if(status==='archived'?!p.archived_at:p.archived_at)return false;\n    if((status==='active'&&!p.active)||(status==='blocked'&&p.active))return false;\n    return [p.name,p.email,p.team,campuses[p.campus]].join(' ').toLocaleLowerCase('vi').includes(term);\n  });\n}\nfunction staffDirectoryTitle(){\n  return staffGroups[staffDirectory.group]?.label||'Tất cả chức vụ';\n}\nfunction staffDirectoryCard(){\n  const options={all:'Nhân sự hiện tại',active:'Đủ điều kiện',blocked:'Cần xác minh / tạm khóa',archived:'Đã xóa khỏi danh sách'};\n  const rows=staffDirectoryRows();\n  return '<section class=\"card\" aria-labelledby=\"staffDirectoryTitle\"><div class=\"card-header\"><h2 id=\"staffDirectoryTitle\">Danh sách · '+E(staffDirectoryTitle())+'</h2>'+\n    '<span id=\"staffDirectoryCount\" class=\"sub\" role=\"status\">'+rows.length+' người</span></div>'+\n    '<div class=\"filters\"><input id=\"staffSearch\" type=\"search\" aria-label=\"Tìm nhân sự\" placeholder=\"Tìm tên, email, tổ hoặc phân hiệu\" value=\"'+E(staffDirectory.query)+'\" oninput=\"filterStaff()\">'+\n    '<select id=\"staffFilter\" aria-label=\"Trạng thái nhân sự\" onchange=\"filterStaff()\">'+Object.entries(options).map(([id,label])=>'<option value=\"'+id+'\"'+(staffDirectory.status===id?' selected':'')+'>'+label+'</option>').join('')+'</select></div>'+\n    staffSelectionToolbar()+'<div id=\"adminTable\">'+staffTable(rows)+'</div></section>';\n}\nfunction chooseStaffGroup(group){\n  if(!actor?.admin||(group!=='all'&&!Object.hasOwn(staffGroups,group)))return;\n  staffDirectory.group=group;\n  document.querySelectorAll('.staff-group-choice').forEach(control=>{\n    control.setAttribute('aria-pressed',String(control.dataset.group===group));\n  });\n  filterStaff();\n}\nfunction staffTable(list){if(!list.length)return '<div class=\"empty\">Không có nhân sự phù hợp.</div>';return '<div class=\"table-wrap\"><table class=\"table\"><thead><tr><th class=\"bulk-check\" scope=\"col\"><label class=\"staff-select-all\"><input type=\"checkbox\" id=\"staffSelectAll\" onchange=\"selectAllVisibleStaff(this.checked)\" aria-label=\"Chọn tất cả tài khoản đủ điều kiện đang hiển thị\">Chọn tất cả</label></th><th>Họ và tên / Email</th><th>Chức vụ</th><th>Tổ / Phân hiệu</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>'+list.map(p=>'<tr>'+staffSelectionCell(p)+'<td><strong>'+E(p.name)+'</strong><small>'+E(p.email||'Chưa xác minh email')+'</small></td><td>'+roles[p.role]+'</td><td>'+E(p.team)+'<small>'+campuses[p.campus]+'</small></td><td><span class=\"badge '+(p.active?'done':'return')+'\">'+(p.archived_at?'Đã xóa':p.active?'Đủ điều kiện':'Tạm khóa')+'</span><small>'+E(p.issue|| (p.has_password?(p.password_pending?'Mật khẩu tạm thời':'Đã có mật khẩu'):'Chưa có mật khẩu'))+'</small></td><td>'+(p.role==='ADMIN'||p.id===actor.id?'—':p.archived_at?button('Khôi phục',\"openArchiveStaff('\"+p.id+\"',true)\",'secondary'):button('Sửa',\"openStaff('\"+p.id+\"')\",'secondary')+(p.active?' '+button(p.has_password?'Cấp lại mật khẩu':'Cấp mật khẩu',\"openResetPassword('\"+p.id+\"')\",'secondary'):'')+' '+button('Xóa nhân sự',\"openArchiveStaff('\"+p.id+\"',false)\",'danger'))+'</td></tr>').join('')+'</tbody></table></div>'}\nfunction canSelectStaff(p){\n  return p.active&&!p.archived_at&&p.role!=='ADMIN'&&p.id!==actor?.id&&p.email;\n}\nfunction staffSelectionCell(p){\n  if(!canSelectStaff(p))return '<td class=\"bulk-check\"></td>';\n  return '<td class=\"bulk-check\"><input type=\"checkbox\" class=\"staff-reset-option\" value=\"'+E(p.id)+'\" aria-label=\"Chọn '+E(p.name+' · '+p.email)+'\" onchange=\"toggleStaffSelection(this)\"'+(selectedStaff.has(p.id)?' checked':'')+'></td>';\n}\nfunction staffSelectionToolbar(){\n  const disabled=selectedStaff.size?'':' disabled';\n  return '<div class=\"bulk-toolbar\"><span id=\"staffSelectedCount\" role=\"status\">Đã chọn '+selectedStaff.size+' tài khoản</span><button type=\"button\" id=\"staffResetSelected\" class=\"button\" onclick=\"openSelectedReset()\"'+disabled+'>Cấp lại mật khẩu đã chọn</button><button type=\"button\" id=\"staffClearSelected\" class=\"button secondary\" onclick=\"clearStaffSelection()\"'+disabled+'>Bỏ chọn tất cả</button></div>';\n}\nfunction visibleStaffOptions(){\n  return [...document.querySelectorAll('#adminTable .staff-reset-option')];\n}\nfunction updateStaffSelection(){\n  const options=visibleStaffOptions();\n  const checked=options.filter(checkbox=>checkbox.checked).length;\n  const selectAll=$('staffSelectAll');\n  if(selectAll){\n    selectAll.disabled=options.length===0;\n    selectAll.checked=checked>0&&checked===options.length;\n    selectAll.indeterminate=checked>0&&checked<options.length;\n  }\n  $('staffSelectedCount').textContent='Đã chọn '+selectedStaff.size+' tài khoản';\n  $('staffResetSelected').disabled=selectedStaff.size===0;\n  $('staffClearSelected').disabled=selectedStaff.size===0;\n}\nfunction selectAllVisibleStaff(checked){\n  for(const checkbox of visibleStaffOptions()){\n    checkbox.checked=checked;\n    if(checked)selectedStaff.add(checkbox.value);\n    else selectedStaff.delete(checkbox.value);\n  }\n  updateStaffSelection();\n}\nfunction toggleStaffSelection(checkbox){\n  if(checkbox.checked)selectedStaff.add(checkbox.value);\n  else selectedStaff.delete(checkbox.value);\n  updateStaffSelection();\n}\nfunction clearStaffSelection(){\n  selectedStaff.clear();\n  visibleStaffOptions().forEach(checkbox=>{checkbox.checked=false});\n  updateStaffSelection();\n}\nfunction openSelectedReset(){\n  if(!actor?.admin||loading||issueBusy)return;\n  const candidates=staffAdmin.filter(p=>selectedStaff.has(p.id)&&canSelectStaff(p));\n  if(!candidates.length)return notify('Chưa chọn tài khoản đủ điều kiện.');\n  issuedList=[];\n  issueDownloaded=false;\n  const names=candidates.map(p=>'<li><strong>'+E(p.name)+'</strong> · '+E(p.email)+'</li>').join('');\n  modal('Cấp lại mật khẩu đã chọn',\n    '<p class=\"notice\">Mỗi tài khoản sẽ có một mật khẩu tạm thời 8 ký tự, hết hạn sau 7 ngày. Mật khẩu cũ và phiên đăng nhập bằng mật khẩu sẽ bị vô hiệu hóa. Người dùng phải đổi mật khẩu khi đăng nhập.</p>'+\n    '<p><strong>Danh sách '+candidates.length+' tài khoản đã chọn</strong></p>'+\n    '<ul class=\"staff-reset-preview\">'+names+'</ul>'+\n    '<div class=\"actions\"><button type=\"button\" class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button type=\"button\" class=\"button\" id=\"issueConfirm\">Xác nhận cấp lại '+candidates.length+' tài khoản</button></div>'+\n    '<p id=\"issueProgress\" role=\"status\" aria-live=\"polite\"></p>');\n  $('issueConfirm').onclick=()=>submitBulkPasswords(candidates,true);\n}\nfunction issueCandidates(){return staffAdmin.filter(p=>p.active&&p.role!=='ADMIN'&&!p.has_password&&p.email)}\nfunction openBulkIssue(){if(!actor?.admin||issueBusy)return;const candidates=issueCandidates();if(!candidates.length)return notify('Tất cả tài khoản đủ điều kiện đã có mật khẩu.');issuedList=[];issueDownloaded=false;modal('Cấp mật khẩu lần đầu cho toàn trường','<p><strong>'+candidates.length+' tài khoản</strong> đang hoạt động chưa có mật khẩu.</p><p class=\"notice\">Mỗi người nhận một mật khẩu ngẫu nhiên 8 ký tự, có hiệu lực 7 ngày. Tài khoản đã có mật khẩu được giữ nguyên. Sau khi cấp, tải danh sách mật khẩu một lần và trao riêng cho từng người. Không chia sẻ cả danh sách trong nhóm chung.</p><div class=\"actions\"><button class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button class=\"button\" id=\"issueConfirm\" onclick=\"submitBulkIssue()\">Xác nhận cấp '+candidates.length+' tài khoản</button></div><p id=\"issueProgress\" role=\"status\" aria-live=\"polite\"></p>')}\nfunction submitBulkIssue(){\n  return submitBulkPasswords(issueCandidates(),false);\n}\nasync function submitBulkPasswords(candidates,reset){\n  if(!actor?.admin||loading||issueBusy||!candidates.length)return;\n  const endpoint=reset?'/api/admin/reset-password':'/api/admin/issue-password';\n  loading=true;\n  issueBusy=true;\n  $('issueConfirm').disabled=true;\n  const failures=[];\n  let done=0;\n  try{\n    for(let i=0;i<candidates.length;i+=4){\n      await Promise.all(candidates.slice(i,i+4).map(async p=>{\n        try{\n          const r=await request(endpoint,{id:p.id});\n          issuedList.push({name:p.name,email:r.email,role:p.role,campus:p.campus,password:r.temporaryPassword});\n          if(reset)selectedStaff.delete(p.id);\n        }catch(e){\n          failures.push({name:p.name,email:p.email,error:e.message});\n        }finally{\n          done++;\n          $('issueProgress').textContent='Đã xử lý '+done+' / '+candidates.length+' tài khoản…';\n        }\n      }));\n    }\n    issuedList.sort((a,b)=>a.name.localeCompare(b.name,'vi'));\n    const action=reset?'cấp lại':'cấp';\n    $('modal').innerHTML='<div class=\"modal-head\"><h2>Kết quả '+action+' mật khẩu</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div>'+\n      '<div class=\"modal-body\"><p><strong>Đã '+action+' mật khẩu cho '+issuedList.length+' tài khoản. '+failures.length+' tài khoản chưa xử lý thành công.</strong></p>'+\n      (issuedList.length?'<p class=\"notice\">Tải danh sách mật khẩu ngay. Hệ thống không lưu mật khẩu rõ và không thể xem lại sau khi đóng. Chỉ trao riêng cho mỗi người tài khoản của họ.</p><button class=\"button\" onclick=\"downloadIssuedPasswords()\">Tải danh sách tài khoản và mật khẩu (Excel)</button>':'')+\n      (failures.length?'<p>Kiểm tra các tài khoản sau trước khi thử lại.</p><ul>'+failures.map(f=>'<li>'+E(f.name)+' · '+E(f.email)+' — '+E(f.error)+'</li>').join('')+'</ul>':'')+\n      '<p id=\"issueDownloadStatus\" role=\"status\"></p><div class=\"actions\"><button class=\"button secondary\" onclick=\"closeModal()\">Hoàn tất</button></div></div>';\n    await loadStaff();\n    render();\n  }catch(e){\n    notify(e.message);\n  }finally{\n    issueBusy=false;\n    loading=false;\n  }\n}\nfunction downloadIssuedPasswords(){\n  if(!actor?.admin||!issuedList.length)return;\n  const rows=[\n    {header:true,cells:['Họ và tên','Chức vụ','Phân hiệu','Email đăng nhập','Mật khẩu tạm thời']},\n    ...issuedList.map(p=>({cells:[p.name,roles[p.role],campuses[p.campus],p.email,p.password]}))\n  ];\n  const workbook=reportXlsx([{name:'Mật khẩu tạm thời',rows,columnWidths:[31,28,27,42,24]}]);\n  const blob=new Blob([workbook],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});\n  const url=URL.createObjectURL(blob),link=document.createElement('a');\n  link.href=url;\n  link.download='DGVC_Mat_khau_tam_thoi_'+new Date().toISOString().slice(0,10)+'.xlsx';\n  link.click();\n  setTimeout(()=>URL.revokeObjectURL(url),1000);\n  issueDownloaded=true;\n  $('issueDownloadStatus').textContent='Đã yêu cầu tải xuống. Kiểm tra tệp tải về trước khi đóng.';\n}\nfunction openResetPassword(id){const p=staffAdmin.find(x=>x.id===id);if(!actor?.admin||!p?.active||p.role==='ADMIN')return;modal(p.has_password?'Cấp lại mật khẩu':'Cấp mật khẩu','<p><strong>'+E(p.name)+'</strong> · '+E(p.email)+'</p><p class=\"notice\">Mật khẩu tạm thời có hiệu lực 7 ngày. Người dùng phải đổi mật khẩu khi đăng nhập. Nếu cấp lại, mật khẩu và các phiên đăng nhập bằng mật khẩu cũ sẽ bị vô hiệu hóa. Chỉ trao mật khẩu trực tiếp cho đúng người.</p><div class=\"actions\"><button class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button class=\"button\" id=\"resetConfirm\" data-id=\"'+E(id)+'\" onclick=\"resetStaffPassword(this.dataset.id)\">Xác nhận cấp mật khẩu</button></div>')}\nasync function resetStaffPassword(id){if(loading||!actor?.admin)return;loading=true;resetBusy=true;$('resetConfirm').disabled=true;try{const r=await request('/api/admin/reset-password',{id});$('modal').innerHTML='<div class=\"modal-head\"><h2>Mật khẩu tạm thời</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div><div class=\"modal-body\"><p><strong>'+E(r.email)+'</strong></p><div class=\"field\"><label for=\"tempPassword\">Mật khẩu tạm thời (chỉ hiển thị một lần)</label><input id=\"tempPassword\" readonly value=\"'+E(r.temporaryPassword)+'\"></div><p>Hết hạn sau '+r.expiresInDays+' ngày. Gửi riêng cho đúng người và yêu cầu đổi mật khẩu. Không lưu vào nhóm chat hoặc bảng công khai.</p><button class=\"button\" onclick=\"closeModal()\">Hoàn tất</button></div>';await loadStaff();render()}catch(e){notify(e.message);if($('resetConfirm'))$('resetConfirm').disabled=false}finally{resetBusy=false;loading=false}}\nfunction filterStaff(){\n  staffDirectory.query=$('staffSearch').value;\n  staffDirectory.status=$('staffFilter').value;\n  const rows=staffDirectoryRows();\n  $('staffDirectoryTitle').textContent='Danh sách · '+staffDirectoryTitle();\n  $('staffDirectoryCount').textContent=rows.length+' người';\n  $('adminTable').innerHTML=staffTable(rows);\n  updateStaffSelection();\n}\nfunction openArchiveStaff(id,restore){const p=staffAdmin.find(x=>x.id===id);if(!actor?.admin||!p)return;modal(restore?'Khôi phục nhân sự':'Xóa nhân sự khỏi danh sách','<p><strong>'+E(p.name)+'</strong> · '+E(p.email||'Chưa có email')+'</p><p class=\"notice\">'+(restore?'Khôi phục thông tin và trạng thái hoạt động trước khi xóa.':'Tài khoản sẽ không thể đăng nhập, không còn trong danh sách nhân sự hiện tại. Các phiếu và kết quả đã duyệt được bảo toàn. Không thể xóa khi còn phiếu chưa hoàn tất.')+'</p><div class=\"actions\"><button class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button id=\"archiveConfirm\" class=\"button '+(restore?'':'danger')+'\" data-id=\"'+E(id)+'\" onclick=\"submitArchiveStaff(this.dataset.id,'+restore+')\">'+(restore?'Xác nhận khôi phục':'Xác nhận xóa nhân sự')+'</button></div>')}\nasync function submitArchiveStaff(id,restore){if(loading||!actor?.admin)return;loading=true;$('archiveConfirm').disabled=true;try{await request(restore?'/api/admin/restore-staff':'/api/admin/archive-staff',{id});closeModal();await loadStaff();await loadState();render();notify(restore?'Đã khôi phục nhân sự.':'Đã xóa nhân sự khỏi danh sách; hồ sơ đánh giá được bảo toàn.')}catch(e){notify(e.message);if($('archiveConfirm'))$('archiveConfirm').disabled=false}finally{loading=false}}\nfunction openStaff(id){const p=staffAdmin.find(x=>x.id===id)||{name:'',email:'',role:'GV',team:'',campus:0,active:0};modal(id?'Cập nhật nhân sự':'Thêm nhân sự','<div class=\"field\"><label for=\"staffName\">Họ và tên</label><input id=\"staffName\" value=\"'+E(p.name)+'\"></div><div class=\"field\"><label for=\"staffEmail\">Email đăng nhập</label><input id=\"staffEmail\" type=\"email\" value=\"'+E(p.email||'')+'\"></div><div class=\"formgrid\"><div class=\"field\"><label for=\"staffRole\">Chức vụ</label><select id=\"staffRole\">'+Object.entries(roles).filter(([k])=>k!=='ADMIN').map(([k,v])=>'<option value=\"'+k+'\" '+(p.role===k?'selected':'')+'>'+v+'</option>').join('')+'</select></div><div class=\"field\"><label for=\"staffCampus\">Phân hiệu</label><select id=\"staffCampus\">'+campuses.map((c,i)=>'<option value=\"'+i+'\" '+(p.campus===i?'selected':'')+'>'+c+'</option>').join('')+'</select></div></div><div class=\"field\"><label for=\"staffTeam\">Tổ công tác</label><select id=\"staffTeam\">'+[...new Set([...staffAdmin.filter(x=>x.role!=='ADMIN').map(x=>x.team),p.team].filter(Boolean))].sort().map(t=>'<option '+(p.team===t?'selected':'')+'>'+E(t)+'</option>').join('')+'</select></div><div class=\"field\"><label><input id=\"staffActive\" type=\"checkbox\" '+(p.active?'checked':'')+'> Cho phép đăng nhập sau khi được cấp quyền truy cập Site</label></div><p class=\"sub\">Thay đổi này không gửi lời mời. Tài khoản đã liên kết không được đổi email tự động.</p><div class=\"actions\">'+button('Lưu thông tin',\"saveStaff('\"+id+\"')\")+'</div>')}\nasync function saveStaff(id){if(loading)return;loading=true;try{await request('/api/admin/staff',{id,name:$('staffName').value,email:$('staffEmail').value,role:$('staffRole').value,team:$('staffTeam').value,campus:Number($('staffCampus').value),active:$('staffActive').checked});closeModal();await loadStaff();await loadState();render();notify('Đã lưu thông tin nhân sự.')}catch(e){notify(e.message)}finally{loading=false}}\nconst parts=currentMonth.split('-');$('period').innerHTML=Array.from({length:36},(_,i)=>{const d=new Date(Number(parts[0]),Number(parts[1])-1-i,1),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');return '<option value=\"'+k+'\">Tháng '+(d.getMonth()+1)+'/'+d.getFullYear()+'</option>'}).join('');$('period').value=period;$('period').onchange=async()=>{period=$('period').value;await reloadData()};\n(async()=>{try{await enterAuthenticated()}catch(e){showBlocked(e)}})();\n","demojs":"\"use strict\";\nconst campuses=['Điểm trường chính','Phân hiệu Long Sơn','Phân hiệu Cao Dương','Phân hiệu Tân Thành'];\nconst roles={GV:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NV:'Nhân viên',TT:'Tổ trưởng',TP:'Tổ phó',PHT:'Phó hiệu trưởng',HT:'Hiệu trưởng'};\nconst people=[\n{id:'gv1',name:'Giáo viên 01',role:'GV',team:'Khoa học tự nhiên',campus:1},{id:'gv2',name:'Giáo viên 02',role:'GVCN',team:'Khoa học tự nhiên',campus:2},{id:'gv3',name:'Giáo viên 03',role:'GV',team:'Khoa học xã hội',campus:3},{id:'gv4',name:'Giáo viên 04',role:'GV',team:'Khoa học xã hội',campus:0},{id:'nv1',name:'Nhân viên 01',role:'NV',team:'Văn phòng',campus:1},{id:'nv2',name:'Nhân viên 02',role:'NV',team:'Văn phòng',campus:0},\n{id:'tt1',name:'Tổ trưởng KHTN',role:'TT',team:'Khoa học tự nhiên',campus:1},{id:'tp1',name:'Tổ phó KHTN',role:'TP',team:'Khoa học tự nhiên',campus:2},{id:'tt2',name:'Tổ trưởng KHXH',role:'TT',team:'Khoa học xã hội',campus:3},{id:'tp2',name:'Tổ phó KHXH',role:'TP',team:'Khoa học xã hội',campus:0},{id:'tt3',name:'Tổ trưởng Văn phòng',role:'TT',team:'Văn phòng',campus:0},{id:'tp3',name:'Tổ phó Văn phòng',role:'TP',team:'Văn phòng',campus:1},\n...campuses.map((c,i)=>({id:'pht'+i,name:'PHT '+(i===0?'điểm chính':c.replace('Phân hiệu ','')),role:'PHT',team:'Ban giám hiệu',campus:i})),{id:'ht',name:'Hiệu trưởng',role:'HT',team:'Ban giám hiệu',campus:0}];\nconst statuses={draft:'Bản nháp',team:'Chờ tổ đánh giá',vp:'Chờ PHT đánh giá',principal:'Chờ HT đánh giá',done:'Đã hoàn thành',return:'Đã trả lại'};\nconst levels=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];\nconst legacyCriteria=[['Phẩm chất chính trị, đạo đức, lối sống',10],['Ý thức tổ chức kỷ luật',10],['Tác phong, tinh thần trách nhiệm',10],['Kết quả thực hiện nhiệm vụ được giao',45],['Chất lượng, tiến độ và hiệu quả công việc',15],['Phối hợp, đổi mới và phát triển chuyên môn',10]];\nconst $=id=>document.getElementById(id), E=s=>String(s??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));\nconst person=id=>people.find(p=>p.id===id), member=p=>['GV','GVCN','NV'].includes(p.role), leader=p=>['TT','TP'].includes(p.role), route=p=>member(p)?['team','vp','principal']:leader(p)?['vp','principal']:p.role==='PHT'?['principal']:[];\nconst sum=a=>a.reduce((x,y)=>x+Number(y),0), scoreFor=f=>f.reviews.find(r=>r.scores)?.score??sum(f.scores);\nconst currentMonth='2026-12';let period=currentMonth,actor=person('ht'),view='home',search='',campusFilter='all',statusFilter='all';\nconst key='dgvc-caoduong-demo-v2-sach';let storage={};try{localStorage.removeItem('dgvc-caoduong-demo-v1');storage=JSON.parse(localStorage.getItem(key)||'{}')}catch{}\nconst persist=()=>{try{localStorage.setItem(key,JSON.stringify(storage))}catch{notify('Không thể lưu trên trình duyệt này.')}};\nconst criteriaNames={GIAO_VIEN:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NHAN_VIEN:'Nhân viên',TO_TRUONG:'Tổ trưởng chuyên môn',TO_PHO:'Tổ phó chuyên môn',TO_TRUONG_VP:'Tổ trưởng văn phòng',TO_PHO_VP:'Tổ phó văn phòng',PHT:'Phó hiệu trưởng'};\nfunction criteriaKey(p){return p.role==='TT'?(p.team==='Văn phòng'?'TO_TRUONG_VP':'TO_TRUONG'):p.role==='TP'?(p.team==='Văn phòng'?'TO_PHO_VP':'TO_PHO'):({GV:'GIAO_VIEN',GVCN:'GVCN',NV:'NHAN_VIEN',PHT:'PHT'})[p.role]}\nfunction newCriteria(p){return [...criterionGroups.TAT_CA,...(criterionGroups[criteriaKey(p)]||[])].map(r=>[...r])}\nfunction criteriaFor(f,p){return f?(Array.isArray(f.criteriaSnapshot)?f.criteriaSnapshot:legacyCriteria):newCriteria(p)}\nfunction templateName(f,p){return f&&!f.criteriaSnapshot?'Mẫu minh họa cũ':criteriaNames[f?.criteriaKey||criteriaKey(p)]||roles[p.role]}\nfunction criteriaIntro(f,p){return '<div class=\"criteria-intro\"><strong>Bộ tiêu chí: '+E(templateName(f,p))+'</strong><p class=\"sub\">'+(f&&!f.criteriaSnapshot?'Phiếu đã lưu theo mẫu cũ; giữ nguyên điểm và dữ liệu. Tạo phiếu ở kỳ chưa có đánh giá để sử dụng bộ tiêu chí mới.':'30 điểm tiêu chí chung + 70 điểm nhiệm vụ theo vị trí việc làm.')+'</p></div>'}\nfunction sectionRow(row,index,cols){return row[5]&& (index===0||index===5)?'<tr class=\"criteria-section\"><th colspan=\"'+cols+'\">'+(row[5]==='common'?'A. TIÊU CHÍ CHUNG – 30 ĐIỂM':'B. NHIỆM VỤ THEO VỊ TRÍ VIỆC LÀM – 70 ĐIỂM')+'</th></tr>':''}\nfunction labelCell(row){return E(row[0])+(row[3]&&row[5]==='job'?'<small class=\"criterion-category\">'+E(row[3])+'</small>':'')+(row[4]?'<small class=\"criterion-hint\"><b>Minh chứng gợi ý:</b> '+E(row[4])+'</small>':'')}\nlet activeCriteria=legacyCriteria;\nconst now=()=>new Date().toLocaleString('vi-VN');\nfunction all(){if(!storage[period]){storage[period]=[];persist()}return storage[period]}\nfunction mine(){return all().find(f=>f.owner===actor.id)}\nfunction canReview(f){const p=person(f.owner);if(p.id===actor.id)return false;return f.status==='team'&&leader(actor)&&member(p)&&actor.team===p.team||f.status==='vp'&&actor.role==='PHT'&&actor.campus===p.campus&&(member(p)||leader(p))||f.status==='principal'&&actor.role==='HT'}\nfunction visibility(f){const p=person(f.owner);return p.id===actor.id||actor.role==='HT'||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='HT'&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team}\nfunction scopedPeople(){return people.filter(p=>p.role!=='HT'&&(actor.role==='HT'||p.id===actor.id||actor.role==='PHT'&&p.campus===actor.campus&&p.role!=='PHT'||leader(actor)&&member(p)&&p.team===actor.team))}\nfunction visible(){return all().filter(visibility)}\nfunction notify(msg){const inline=$('formError');if($('dialog')?.open&&inline){inline.textContent=msg;inline.hidden=false;inline.scrollIntoView({block:'nearest'});return}$('toast').textContent=msg;$('toast').style.display='block';clearTimeout(notify.t);notify.t=setTimeout(()=>$('toast').style.display='none',3500)}\nconst badge=s=>'<span class=\"badge '+s+'\">'+statuses[s]+'</span>';\nconst navItems=[['home','▦','Tổng quan'],['self','▤','Phiếu tự đánh giá'],['inbox','✓','Phiếu chờ đánh giá'],['records','▱','Danh sách phiếu'],['summary','▥','Tổng hợp kết quả'],['staff','♙','Danh sách nhân sự'],['guide','ⓘ','Quy trình & hướng dẫn']];\nfunction go(v){view=v;search='';campusFilter='all';statusFilter='all';document.body.classList.remove('menu-open');render()}\nfunction renderNav(){const n=all().filter(canReview).length;$('nav').innerHTML=navItems.filter(([v])=>v!=='self'||actor.role!=='HT').filter(([v])=>v!=='inbox'||!member(actor)).map(([v,icon,label])=>'<button class=\"nav-btn '+(v===view?'active':'')+'\" data-nav=\"'+v+'\"><span class=\"nav-icon\">'+icon+'</span>'+label+(v==='inbox'&&n?'<span class=\"nav-count\">'+n+'</span>':'')+'</button>').join('');document.querySelectorAll('[data-nav]').forEach(b=>b.onclick=()=>go(b.dataset.nav))}\nfunction heading(eyebrow,title,sub,action=''){return '<div class=\"page-heading\"><div><div class=\"eyebrow\">'+eyebrow+'</div><h1>'+title+'</h1><p class=\"sub\">'+sub+'</p></div>'+action+'</div>'}\nfunction button(label,action,cls=''){return '<button class=\"button '+cls+'\" onclick=\"'+action+'\">'+label+'</button>'}\nfunction table(fs,bulk=false){if(!fs.length)return '<div class=\"empty\">Không có phiếu phù hợp.</div>';return '<div class=\"table-wrap\"><table class=\"table\"><thead><tr>'+(bulk?'<th class=\"bulk-check\"><input type=\"checkbox\" id=\"bulkAll\" aria-label=\"Chọn tất cả phiếu đang hiển thị\" onchange=\"selectAllBulk(this.checked)\"></th>':'')+'<th>Viên chức</th><th>Phân hiệu / điểm trường</th><th>Điểm tự đánh giá</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>'+fs.map(f=>{const p=person(f.owner);return '<tr>'+(bulk?'<td class=\"bulk-check\"><input type=\"checkbox\" class=\"bulk-option\" value=\"'+E(f.id)+'\" aria-label=\"Chọn '+E(p.name)+'\" onchange=\"updateBulkSelection()\"></td>':'')+'<td><strong>'+E(p.name)+'</strong><small>'+roles[p.role]+' · '+E(p.team)+'</small></td><td>'+campuses[p.campus]+'</td><td><strong>'+sum(f.scores)+'</strong>/100</td><td>'+badge(f.status)+'</td><td><button class=\"link\" onclick=\"openRecord(\\''+f.id+'\\')\">'+(canReview(f)?'Đánh giá':f.owner===actor.id&&['draft','return'].includes(f.status)?'Tiếp tục':'Xem chi tiết')+'</button></td></tr>'}).join('')+'</tbody></table></div>'}\nfunction flows(){return [['Giáo viên / GVCN / Nhân viên','Tự đánh giá','Tổ trưởng / Tổ phó','PHT phụ trách','Hiệu trưởng'],['Tổ trưởng / Tổ phó','Tự đánh giá','PHT phụ trách','Hiệu trưởng'],['Phó hiệu trưởng','Tự đánh giá','Hiệu trưởng']].map(arr=>'<div class=\"flow\"><div class=\"flow-label\">'+arr[0]+'</div>'+arr.slice(1).map((s,i)=> (i?'<span class=\"arrow\">›</span>':'')+'<span class=\"step '+(i===arr.length-2?'final':'')+'\">'+s+'</span>').join('')+'</div>').join('')}\nfunction metric(label,num,small,icon){return '<div class=\"metric\"><div class=\"metric-head\">'+label+'<span class=\"metric-icon\">'+icon+'</span></div><div class=\"number\">'+num+'</div><small>'+small+'</small></div>'}\nfunction home(){const fs=visible(),ps=scopedPeople(),done=fs.filter(f=>f.status==='done').length,queue=all().filter(canReview);return heading('Tổng quan kỳ đánh giá','Xin chào, '+E(actor.name)+'!',roles[actor.role]+' · '+(actor.role==='HT'?'Toàn trường':campuses[actor.campus]),actor.role!=='HT'?button('＋ Phiếu của tôi',\"go('self')\"):button('Xem phiếu chờ duyệt',\"go('inbox')\"))+'<div class=\"notice\"><span>ⓘ</span><div><strong>Bản kiểm thử nghiệp vụ</strong> · Chọn tài khoản tại góc trên để trải nghiệm quy trình. Dữ liệu và các vai trò đều là minh họa, chưa kết nối hồ sơ chính thức.</div></div><div class=\"metrics\">'+metric('Nhân sự thuộc phạm vi',ps.length,'Người cần đánh giá','♙')+metric('Phiếu đã trình',fs.filter(f=>!['draft','return'].includes(f.status)).length,'Trong kỳ đang chọn','▤')+metric('Chờ bạn đánh giá',queue.length,'Cần xử lý','◷')+metric('Đã hoàn thành',done,ps.length?Math.round(done/ps.length*100)+'% nhân sự':'0%','✓')+'</div><div class=\"two\"><div class=\"card\"><div class=\"card-header\"><h2>Quy trình đánh giá</h2><span class=\"tag\">3 luồng</span></div>'+flows()+'</div><div class=\"card\"><div class=\"card-header\"><h2>Tiến độ theo phân hiệu</h2><span class=\"sub\">Đã hoàn thành</span></div>'+campuses.map((c,i)=>{const total=ps.filter(p=>p.campus===i).length,num=fs.filter(f=>f.status==='done'&&person(f.owner).campus===i).length;return '<div class=\"bar-row\"><div class=\"bar-label\"><span>'+c+'</span><strong>'+num+'/'+total+'</strong></div><div class=\"bar\"><i style=\"width:'+(total?100*num/total:0)+'%\"></i></div></div>'}).join('')+'</div></div><div class=\"card\"><div class=\"card-header\"><h2>'+(member(actor)?'Phiếu của tôi':'Phiếu cần xử lý')+'</h2>'+button('Xem tất cả',\"go('records')\",'secondary')+'</div>'+table(member(actor)?fs:queue)+'</div>'}\nfunction listPage(inbox=false){let fs=inbox?all().filter(canReview):visible();return heading('Quản lý phiếu',inbox?'Phiếu chờ đánh giá':'Danh sách phiếu',inbox?'Chỉ hiển thị phiếu đúng thẩm quyền của tài khoản đang chọn.':'Tra cứu phiếu trong phạm vi quản lý.')+'<div class=\"card\"><div class=\"filters\"><input id=\"search\" type=\"search\" placeholder=\"Tìm tên hoặc tổ chuyên môn\" aria-label=\"Tìm kiếm\"><select id=\"campusFilter\"><option value=\"all\">Tất cả phân hiệu</option>'+campuses.map((c,i)=>'<option value=\"'+i+'\">'+c+'</option>').join('')+'</select><select id=\"statusFilter\"><option value=\"all\">Tất cả trạng thái</option>'+Object.entries(statuses).map(([k,v])=>'<option value=\"'+k+'\">'+v+'</option>').join('')+'</select></div><div id=\"listTable\">'+inboxTable(fs,inbox)+'</div></div>'}\nfunction filterList(){const q=$('search').value.toLowerCase(),c=$('campusFilter').value,s=$('statusFilter').value;const fs=(view==='inbox'?all().filter(canReview):visible()).filter(f=>{const p=person(f.owner);return (p.name+' '+p.team).toLowerCase().includes(q)&&(c==='all'||p.campus===+c)&&(s==='all'||f.status===s)});$('listTable').innerHTML=inboxTable(fs,view==='inbox')}\nfunction bulkAllowed(){return ['PHT','HT'].includes(actor?.role)}\nlet bulkBusy=false,bulkSnapshot=null;\nfunction inboxTable(fs,inbox){if(!inbox||!bulkAllowed()||!fs.length)return table(fs);return '<div class=\"bulk-toolbar\"><span id=\"bulkCount\" aria-live=\"polite\">Đã chọn 0/'+fs.length+' phiếu</span><button type=\"button\" class=\"button secondary\" id=\"bulkStart\" onclick=\"openBulkReview()\" disabled>Đánh giá hàng loạt</button><small>Chọn các phiếu cần xử lý; có thể lọc trước khi chọn tất cả.</small></div>'+table(fs,true)}\nfunction bulkChecks(){return [...document.querySelectorAll('#listTable .bulk-option')]}\nfunction selectAllBulk(checked){bulkChecks().forEach(el=>el.checked=checked);updateBulkSelection()}\nfunction updateBulkSelection(){const checks=bulkChecks(),count=checks.filter(el=>el.checked).length;const header=$('bulkAll');if(!header)return;header.checked=count===checks.length&&count>0;header.indeterminate=count>0&&count<checks.length;$('bulkCount').textContent='Đã chọn '+count+'/'+checks.length+' phiếu';$('bulkStart').disabled=!count}\nfunction openBulkReview(){if(!bulkAllowed()||bulkBusy)return;const ids=new Set(bulkChecks().filter(el=>el.checked).map(el=>el.value));const selected=all().filter(f=>ids.has(f.id)&&canReview(f));if(!selected.length)return notify('Chưa chọn phiếu hợp lệ.');bulkSnapshot={period,actor:actor.id,forms:selected.map(f=>({id:f.id,owner:f.owner,version:f.version,first:f.reviews.length===0,scores:f.reviews.length===0?[...f.scores]:null,name:person(f.owner).name,level:f.reviews.at(-1)?.level||f.selfLevel}))};const firstCount=bulkSnapshot.forms.filter(f=>f.first).length;modal('Đánh giá hàng loạt · '+E(period),'<p class=\"notice\">Đang chuẩn bị '+selected.length+' phiếu. Điểm đã chấm ở cấp đầu tiên được giữ nguyên. Xếp loại mặc định lấy từ cấp trước; kiểm tra và điều chỉnh từng người trước khi xác nhận.</p><div class=\"field\"><label for=\"bulkComment\">Nhận xét chung (bắt buộc nếu không nhập nhận xét riêng)</label><textarea id=\"bulkComment\" placeholder=\"Nhập nhận xét áp dụng cho những phiếu không có nhận xét riêng\"></textarea></div>'+(firstCount?'<div class=\"notice\"><label><input type=\"checkbox\" id=\"bulkCopyConfirm\"> Tôi đồng ý lấy điểm tự chấm của '+firstCount+' phiếu mà tôi là cấp chấm đầu tiên. Phiếu cần chỉnh từng tiêu chí hãy đánh giá riêng.</label></div>':'')+'<div class=\"table-wrap\"><table class=\"table bulk-review-table\"><thead><tr><th>Viên chức</th><th>Điểm sử dụng</th><th>Xếp loại</th><th>Nhận xét riêng (nếu cần)</th></tr></thead><tbody>'+selected.map((f,i)=>{const p=person(f.owner);return '<tr><td><strong>'+E(p.name)+'</strong><small>'+E(roles[p.role])+' · '+E(campuses[p.campus])+'</small></td><td><strong>'+scoreFor(f)+'/100</strong><small>'+(f.reviews.length?'Điểm cấp chấm đầu tiên':'Lấy điểm tự chấm')+'</small></td><td><select id=\"bulkLevel'+i+'\" aria-label=\"Xếp loại '+E(p.name)+'\">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></td><td><textarea id=\"bulkComment'+i+'\" aria-label=\"Nhận xét riêng '+E(p.name)+'\" rows=\"2\" placeholder=\"Dùng nhận xét chung\"></textarea></td></tr>'}).join('')+'</tbody></table></div><div class=\"actions\"><button type=\"button\" class=\"button secondary\" onclick=\"closeModal()\">Hủy</button><button type=\"button\" class=\"button\" id=\"bulkSubmit\" onclick=\"submitBulkReview()\">'+(actor.role==='HT'?'Xác nhận duyệt cuối':'Xác nhận và trình Hiệu trưởng')+' · '+selected.length+' phiếu</button></div><p id=\"bulkProgress\" role=\"status\" aria-live=\"polite\"></p>')}\nfunction collectBulkReview(){if(!bulkSnapshot||bulkSnapshot.period!==period||bulkSnapshot.actor!==actor.id||!bulkAllowed())return null;const comment=$('bulkComment').value.trim(),forms=bulkSnapshot.forms; if(forms.some(f=>f.first)&&!$('bulkCopyConfirm')?.checked){notify('Vui lòng xác nhận lấy điểm tự chấm cho các phiếu cần chấm trực tiếp.');return null}const payloads=forms.map((f,i)=>({...f,comment:$('bulkComment'+i).value.trim()||comment,level:$('bulkLevel'+i).value}));if(payloads.some(f=>!f.comment||!levels.includes(f.level))){notify('Mỗi phiếu phải có nhận xét và xếp loại hợp lệ.');return null}return payloads}\nfunction renderBulkResult(ok,failed){bulkSnapshot=null;$('modal').innerHTML='<div class=\"modal-head\"><h2>Kết quả đánh giá hàng loạt</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div><div class=\"modal-body\"><p class=\"notice\">Đã xử lý thành công '+ok+' phiếu; '+failed.length+' phiếu chưa xác nhận thành công.</p>'+(failed.length?'<p>Kiểm tra lại các phiếu sau trong danh sách chờ trước khi thực hiện lại:</p><ul>'+failed.map(f=>'<li><strong>'+E(f.name)+'</strong>: '+E(f.error)+'</li>').join('')+'</ul>':'<p>Tất cả các phiếu đã được chuyển theo đúng thẩm quyền.</p>')+'<div class=\"actions\"><button class=\"button\" onclick=\"closeModal()\">Đóng</button></div></div>'}\nfunction submitBulkReview(){if(bulkBusy)return;const payloads=collectBulkReview();if(!payloads)return;bulkBusy=true;let ok=0;const failed=[];try{for(const row of payloads){const f=all().find(x=>x.id===row.id);if(!f||!canReview(f)||((f.reviews.length===0)!==row.first)){failed.push({name:row.name,error:'Phiếu không còn ở trạng thái chờ đánh giá.'});continue}const steps=route(person(f.owner)),next=steps[steps.indexOf(f.status)+1]||'done';f.reviews.push({stage:f.status,by:actor.id,level:row.level,comment:row.comment,...(row.first?{scores:row.scores,score:sum(row.scores)}:{})});f.history.push({by:actor.id,action:next==='done'?'Duyệt kết quả cuối cùng':'Đánh giá và chuyển cấp trên',at:now()});f.status=next;ok++}persist();render();renderBulkResult(ok,failed)}finally{bulkBusy=false}}\nfunction selfPage(){const f=mine();if(!f)return heading('Cá nhân','Phiếu tự đánh giá','Tạo phiếu cho kỳ '+period)+ '<div class=\"card\"><h2>Chưa có phiếu đánh giá</h2><p class=\"sub\" style=\"margin:12px 0\">Hoàn thành nội dung tự đánh giá trước khi trình cấp có thẩm quyền.</p>'+button('Tạo phiếu mới',\"openSelf()\")+'</div>';return heading('Cá nhân','Phiếu tự đánh giá','Theo dõi và hoàn thiện phiếu của bạn')+'<div class=\"card\"><div class=\"card-header\"><h2>'+E(actor.name)+'</h2>'+badge(f.status)+'</div>'+table([f])+'</div>'}\nfunction summary(){return reportPage()}\nasync function fetchReportData(months){return buildReport(actor,people,months.flatMap(m=>(storage[m]||[]).map(f=>({...f,period:m}))),months)}\nfunction staff(){return heading('Tổ chức','Danh sách nhân sự','Danh sách minh họa theo quyền quản lý hiện tại.')+'<div class=\"card\"><div class=\"table-wrap\"><table class=\"table\"><thead><tr><th>Họ và tên (mẫu)</th><th>Chức vụ</th><th>Tổ chuyên môn</th><th>Đơn vị</th></tr></thead><tbody>'+scopedPeople().map(p=>'<tr><td><strong>'+E(p.name)+'</strong></td><td>'+roles[p.role]+'</td><td>'+E(p.team)+'</td><td>'+campuses[p.campus]+'</td></tr>').join('')+'</tbody></table></div></div>'}\nfunction guide(){return heading('Nghiệp vụ','Quy trình & hướng dẫn','Phân định trách nhiệm theo từng chức vụ.')+'<div class=\"card\">'+flows()+'</div><div class=\"card\"><h2>Phân quyền xử lý phiếu</h2><div class=\"record-section role-card\"><h3>Tổ trưởng / Tổ phó</h3><p>Đánh giá thành viên toàn tổ, không giới hạn phân hiệu; phiếu của chính mình trình PHT phụ trách.</p></div><div class=\"record-section role-card\"><h3>Phó hiệu trưởng</h3><p>Nhận phiếu do tổ chuyển thuộc phân hiệu quản lý; đánh giá trực tiếp tổ trưởng, tổ phó của phân hiệu. Tự đánh giá và trình Hiệu trưởng.</p></div><div class=\"record-section role-card\"><h3>Hiệu trưởng</h3><p>Đánh giá cuối cùng các phiếu đã qua cấp có thẩm quyền. Chấm điểm trực tiếp đối với phiếu PHT.</p></div><p class=\"notice\">Mỗi vị trí việc làm có bộ tiêu chí 100 điểm riêng (30 điểm chung, 70 điểm nhiệm vụ), lấy từ bảng TIEU_CHI của hồ sơ nhà trường. Cấp chấm đầu tiên chấm điểm; các cấp tiếp theo nhận xét và xếp loại. Dữ liệu nhân sự vẫn là minh họa.</p></div><div class=\"card\"><h2>Cơ cấu nhà trường</h2><div class=\"campus-grid\" style=\"margin-top:15px\">'+campuses.map(c=>'<div class=\"campus\"><strong>'+c+'</strong><span class=\"sub\">Quản lý theo phân công của Ban giám hiệu</span></div>').join('')+'</div></div>'}\nfunction render(){renderNav();$('avatar').textContent=actor.role;$('app').innerHTML=({home,self:selfPage,inbox:()=>listPage(true),records:()=>listPage(),summary,staff,guide}[view]||home)();if(['records','inbox'].includes(view)){['search','campusFilter','statusFilter'].forEach(id=>$(id).addEventListener(id==='search'?'input':'change',filterList))}if(view==='summary')refreshReport()}\nfunction modal(title,body){$('modal').innerHTML='<div class=\"modal-head\"><h2>'+title+'</h2><button class=\"close\" onclick=\"closeModal()\" aria-label=\"Đóng\">✕</button></div><div class=\"modal-body\"><div id=\"formError\" class=\"form-error\" role=\"alert\" hidden></div>'+body+'</div>';$('dialog').showModal()}\nfunction closeModal(){if(bulkBusy)return;$('dialog').close();bulkSnapshot=null}\n$('dialog').addEventListener('cancel',e=>{if(bulkBusy)e.preventDefault();else bulkSnapshot=null});\nconst options=val=>levels.map(l=>'<option '+(val===l?'selected':'')+'>'+l+'</option>').join('');\nfunction scoreFields(scores,criteria){activeCriteria=criteria;return '<div class=\"table-wrap\"><table class=\"table\" style=\"min-width:400px\"><thead><tr><th>Tiêu chí đánh giá</th><th>Tối đa</th><th>Điểm</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,3)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td><input class=\"score-input\" aria-label=\"'+E(c)+'\" type=\"number\" min=\"0\" max=\"'+max+'\" step=\"1\" required value=\"'+(scores[i]??0)+'\" oninput=\"updateScore()\"></td></tr>'}).join('')+'</tbody></table></div><div class=\"score-box\"><span>Tổng điểm</span><strong id=\"scoreTotal\">'+sum(scores)+' / 100</strong></div>'}\nfunction updateScore(){const inputs=[...document.querySelectorAll('.score-input')];$('scoreTotal').textContent=inputs.some(x=>x.value===''||!x.checkValidity())?'Điểm chưa hợp lệ':sum(inputs.map(x=>+x.value))+' / 100';}\nfunction copySelfScores(id){const f=all().find(x=>x.id===id);if(!f||!canReview(f)||f.reviews.length!==0)return;const inputs=[...$('dialog').querySelectorAll('.score-input')];if(inputs.length!==f.scores.length)return notify('Bộ tiêu chí không khớp.');inputs.forEach((el,i)=>el.value=String(f.scores[i]));updateScore();if($('formError'))$('formError').hidden=true}\nfunction readScores(){const inputs=[...document.querySelectorAll('.score-input')];const invalid=inputs.find(x=>!x.checkValidity()||x.value==='');if(inputs.length!==activeCriteria.length||invalid){notify('Điểm phải là số nguyên trong giới hạn từng tiêu chí.');invalid?.focus();return null}return inputs.map(x=>+x.value)}\nfunction openSelf(){if(actor.role==='HT')return;const f=mine();if(f&&!['draft','return'].includes(f.status))return openRecord(f.id);const criteria=criteriaFor(f,actor);modal('Phiếu tự đánh giá · '+period,'<div class=\"detail-grid\"><div><small>Viên chức</small><strong>'+E(actor.name)+'</strong></div><div><small>Đơn vị</small><strong>'+campuses[actor.campus]+'</strong></div></div>'+criteriaIntro(f,actor)+scoreFields(f?.scores||criteria.map(()=>0),criteria)+'<div class=\"field\"><label for=\"strength\">Ưu điểm, kết quả nổi bật</label><textarea id=\"strength\">'+E(f?.strength||'')+'</textarea></div><div class=\"field\"><label for=\"weakness\">Hạn chế, biện pháp khắc phục</label><textarea id=\"weakness\">'+E(f?.weakness||'')+'</textarea></div><div class=\"field\"><label for=\"level\">Tự xếp loại</label><select id=\"level\">'+options(f?.selfLevel||levels[1])+'</select></div><div class=\"actions\">'+(f?button('Xuất PDF phiếu đã lưu',\"printRecord('\"+f.id+\"')\",'secondary'):'')+button('Lưu nháp','saveSelf(false)','secondary')+button('Trình đánh giá','saveSelf(true)')+'</div>')}\nfunction saveSelf(submit){const scores=readScores();if(!scores)return;const strength=$('strength').value.trim(),weakness=$('weakness').value.trim();if(submit&&(!strength||!weakness)){notify('Vui lòng nhập ưu điểm và hạn chế trước khi trình.');return}let f=mine();if(f&&!['draft','return'].includes(f.status))return;if(!f){f={id:actor.id,owner:actor.id,period,criteriaKey:criteriaKey(actor),criteriaSnapshot:activeCriteria.map(r=>[...r]),reviews:[],history:[]};all().push(f)}Object.assign(f,{scores,strength,weakness,selfLevel:$('level').value,status:submit?route(actor)[0]:'draft',reviews:[]});f.history.push({by:actor.id,action:submit?'Trình phiếu tự đánh giá':'Lưu nháp',at:now()});persist();closeModal();render();notify(submit?'Đã trình phiếu đến đúng cấp đánh giá.':'Đã lưu phiếu nháp.')}\nfunction openRecord(id){const f=all().find(x=>x.id===id);if(!f||!visibility(f))return;if(f.owner===actor.id&&['draft','return'].includes(f.status))return openSelf();const p=person(f.owner),criteria=criteriaFor(f,p),review=canReview(f),first=f.reviews.length===0,editing=review&&first,stageLabel=member(p)?'Tổ chấm':leader(p)?'PHT chấm':'HT chấm',target=f.status==='team'?'PHT phụ trách '+campuses[p.campus]:f.status==='vp'?'Hiệu trưởng':'Hoàn thành đánh giá';activeCriteria=criteria;const details='<div class=\"detail-grid\"><div><small>Viên chức</small><strong>'+E(p.name)+'</strong></div><div><small>Chức vụ</small><strong>'+roles[p.role]+'</strong></div><div><small>Tổ</small>'+E(p.team)+'</div><div><small>Đơn vị</small>'+campuses[p.campus]+'</div></div>'+badge(f.status)+criteriaIntro(f,p)+'<div class=\"record-section\"><h3>I. Kết quả tự đánh giá</h3><div class=\"score-box\"><span>'+E(f.selfLevel)+'</span><strong>'+sum(f.scores)+' / 100</strong></div><div class=\"table-wrap\"><table class=\"table\" style=\"min-width:350px\"><thead><tr><th>Tiêu chí</th><th>Tối đa</th><th>Tự chấm</th><th>'+stageLabel+'</th></tr></thead><tbody>'+criteria.map((row,i)=>{const [c,max]=row;return sectionRow(row,i,4)+'<tr><td>'+labelCell(row)+'</td><td>'+max+'</td><td>'+f.scores[i]+'</td><td>'+(editing?'<input class=\"score-input\" aria-label=\"'+stageLabel+': '+E(c)+'\" type=\"number\" min=\"0\" max=\"'+max+'\" step=\"1\" required value=\"'+f.scores[i]+'\" oninput=\"updateScore()\">':(f.reviews[0]?.scores?.[i]??'—'))+'</td></tr>'}).join('')+'</tbody></table></div>'+(editing?'<div class=\"score-box\"><span>Tổng điểm '+stageLabel.toLowerCase()+'</span><strong id=\"scoreTotal\">'+sum(f.scores)+' / 100</strong></div><div class=\"actions\">'+button('Lấy điểm tự chấm',\"copySelfScores('\"+id+\"')\",'secondary')+'</div>':'')+'<h3 style=\"margin-top:15px\">Ưu điểm</h3><p>'+E(f.strength)+'</p><h3 style=\"margin-top:15px\">Hạn chế</h3><p>'+E(f.weakness)+'</p></div><div class=\"record-section\"><h3>II. Kết quả đánh giá các cấp</h3>'+ (f.reviews.length?f.reviews.map(r=>'<div class=\"record-section role-card\"><strong>'+E(person(r.by).name)+'</strong> · '+roles[person(r.by).role]+'<p>'+E(r.level)+(r.score!==undefined?' · '+r.score+'/100':'')+'</p><p>'+E(r.comment)+'</p></div>').join(''):'<p class=\"sub\">Chưa có đánh giá của cấp trên.</p>')+'</div>';\nconst form=review?'<div class=\"record-section\"><h3>III. Ý kiến đánh giá của '+E(actor.name)+'</h3>'+(first?'':'<div class=\"score-box\"><span>Điểm đã chấm ở cấp đầu tiên</span><strong>'+scoreFor(f)+' / 100</strong></div>')+'<div class=\"field\"><label for=\"reviewLevel\">Xếp loại</label><select id=\"reviewLevel\">'+options(f.reviews.at(-1)?.level||f.selfLevel)+'</select></div><div class=\"field\"><label for=\"comment\">Nhận xét / lý do trả lại (bắt buộc)</label><textarea id=\"comment\" placeholder=\"Nhập nhận xét...\" required></textarea></div><p class=\"sub\">Nơi nhận tiếp theo: <strong>'+E(target)+'</strong></p><div class=\"actions\">'+button('Trả lại phiếu',\"reviewForm('\"+id+\"',false)\",'danger')+button(f.status==='principal'?'Duyệt kết quả cuối cùng':f.status==='team'?'Lưu và trình PHT':'Lưu và trình Hiệu trưởng',\"reviewForm('\"+id+\"',true)\")+'</div></div>':'';\nconst history='<div class=\"record-section\"><h3>Lịch sử xử lý</h3><div class=\"timeline\">'+f.history.map(h=>'<div class=\"timeline-item\"><strong>'+E(h.action)+'</strong><small>'+E(person(h.by).name)+' · '+E(h.at)+'</small></div>').join('')+'</div></div>';\nmodal('Phiếu đánh giá viên chức · '+period,details+form+history+'<div class=\"actions\">'+button('Xuất PDF phiếu đã lưu',\"printRecord('\"+id+\"')\",'secondary')+'</div>')}\nconst stageTitle={team:'Tổ trưởng/Tổ phó',vp:'Phó hiệu trưởng',principal:'Hiệu trưởng'};\nfunction printMarkup(f){\n  const p=person(f.owner),criteria=criteriaFor(f,p),steps=route(p),first=f.reviews.find(r=>r.stage===steps[0]),final=f.reviews.find(r=>r.stage==='principal'),max=sum(criteria.map(c=>c[1]));\n  const firstTitle=steps[0]==='team'?'Tổ chấm':steps[0]==='vp'?'PHT chấm':'HT chấm';\n  const totalFirst=Array.isArray(first?.scores)?sum(first.scores):'—';\n  const [year,month]=String(f.period||period).split('-');\n  const present=x=>x===null||x===undefined||x===''?'—':E(x);\n  const reviewSections=steps.map((stage,i)=>{\n    const r=f.reviews.find(x=>x.stage===stage), reviewer=r?person(r.by):null;\n    return '<section class=\"pdf-section\"><h3>'+['III','IV','V'][i]+'. Kết quả đánh giá của '+stageTitle[stage]+'</h3>'+\n      '<p><b>Người đánh giá:</b> '+(reviewer?E(reviewer.name)+' ('+E(roles[reviewer.role])+')':'Chưa đánh giá')+'</p>'+\n      (i===0?'<p><b>Tổng điểm:</b> '+present(r?.score!==undefined?r.score:totalFirst)+(totalFirst==='—'?'':' / '+max)+'</p>':'')+\n      '<p><b>Nhận xét:</b></p><p class=\"pdf-note\">'+present(r?.comment)+'</p>'+\n      '<p><b>Xếp loại:</b> '+present(r?.level)+'</p></section>';\n  }).join('');\n  const signaturePeople=[{label:'Người tự đánh giá',name:p.name},...steps.map(stage=>{\n    const r=f.reviews.find(x=>x.stage===stage),who=r?person(r.by):null;\n    return {label:who?roles[who.role]:stageTitle[stage],name:who?.name||''};\n  })];\n  return '<article class=\"pdf-page\"><header class=\"pdf-header\"><div>UBND XÃ CAO DƯƠNG<br><span>TRƯỜNG THCS CAO DƯƠNG</span><div class=\"pdf-rule\"></div></div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b><div class=\"pdf-rule\"></div></div></header>'+\n    '<h1>PHIẾU ĐÁNH GIÁ, XẾP LOẠI VIÊN CHỨC</h1><p class=\"pdf-period\">Tháng '+Number(month)+' năm '+E(year)+'</p>'+\n    '<p class=\"pdf-demo\">DỮ LIỆU THỬ NGHIỆM · '+E(statuses[f.status])+'</p>'+\n    '<div class=\"pdf-info\"><p><b>Họ và tên:</b> '+E(p.name)+'</p><p><b>Chức vụ:</b> '+E(roles[p.role])+'</p><p><b>Tổ:</b> '+E(p.team)+'</p><p><b>Đơn vị công tác:</b> '+E(campuses[p.campus])+'</p></div><p><b>Bộ tiêu chí:</b> '+E(templateName(f,p))+'</p>'+\n    '<section class=\"pdf-section\"><h3>I. Nội dung và kết quả chấm điểm</h3><table class=\"pdf-table\"><thead><tr><th>STT</th><th>Tiêu chí đánh giá</th><th>Điểm tối đa</th><th>Tự chấm</th><th>'+firstTitle+'</th></tr></thead><tbody>'+\n    criteria.map((row,i)=>{const [label,limit]=row;return sectionRow(row,i,5)+'<tr><td>'+(i+1)+'</td><td>'+E(label)+'</td><td>'+limit+'</td><td>'+present(f.scores[i])+'</td><td>'+present(first?.scores?.[i])+'</td></tr>'}).join('')+\n    '<tr class=\"pdf-total\"><td colspan=\"2\">Tổng điểm</td><td>'+max+'</td><td>'+sum(f.scores)+'</td><td>'+present(totalFirst)+'</td></tr></tbody></table></section>'+\n    '<section class=\"pdf-section\"><h3>II. Kết quả tự đánh giá</h3><p><b>Ưu điểm, kết quả nổi bật:</b></p><p class=\"pdf-note\">'+present(f.strength)+'</p><p><b>Hạn chế, biện pháp khắc phục:</b></p><p class=\"pdf-note\">'+present(f.weakness)+'</p><p><b>Tổng điểm tự đánh giá:</b> '+sum(f.scores)+' / '+max+'</p><p><b>Tự xếp loại:</b> '+present(f.selfLevel)+'</p></section>'+\n    reviewSections+'<section class=\"pdf-section pdf-final\"><h3>Kết quả xếp loại cuối cùng</h3><p><b>Điểm đánh giá:</b> '+(totalFirst==='—'?'Chưa chấm':present(totalFirst)+' / '+max)+'</p><p><b>Xếp loại:</b> '+(f.status==='done'&&final?present(final.level):'Chưa được Hiệu trưởng phê duyệt')+'</p></section>'+\n    '<section class=\"pdf-signatures\" style=\"--sign-count:'+signaturePeople.length+'\">'+signaturePeople.map(s=>'<div><b>'+E(s.label)+'</b><p>(Ký, ghi rõ họ tên)</p><div class=\"pdf-sign-space\"></div><strong>'+E(s.name||'')+'</strong></div>').join('')+'</section></article>';\n}\nfunction printRecord(id){\n  const f=all().find(x=>x.id===id);if(!f||!visibility(f)){notify('Không tìm thấy phiếu hoặc không có quyền xuất.');return;}\n  const root=$('printRoot'),dlg=$('dialog');root.innerHTML=printMarkup(f);\n  // Print from the ordinary document flow, not the scrollable top-layer dialog.\n  const wasOpen=dlg.open;if(wasOpen)dlg.close();\n  const oldTitle=document.title;document.title='Phieu_danh_gia_'+person(f.owner).name+'_'+f.period;\n  try{window.print()}finally{document.title=oldTitle;if(wasOpen&&!dlg.open)dlg.showModal();}\n}\n\nfunction reviewForm(id,approve){const f=all().find(x=>x.id===id);if(!f||!canReview(f))return;const comment=$('comment').value.trim();if(!comment){notify('Vui lòng nhập nhận xét hoặc lý do trả lại.');$('comment').focus();return}if(!approve){f.history.push({by:actor.id,action:'Trả lại phiếu: '+comment,at:now()});f.status='return';f.reviews=[];}else{const first=f.reviews.length===0,scores=first?readScores():null;if(first&&!scores)return;f.reviews.push({stage:f.status,by:actor.id,level:$('reviewLevel').value,comment,...(first?{scores,score:sum(scores)}:{})});const steps=route(person(f.owner)),next=steps[steps.indexOf(f.status)+1]||'done';f.history.push({by:actor.id,action:next==='done'?'Duyệt kết quả cuối cùng':'Đánh giá và chuyển cấp trên',at:now()});f.status=next}persist();closeModal();render();notify(approve?(f.status==='vp'?'Đã lưu và chuyển phiếu đến PHT phụ trách '+campuses[person(f.owner).campus]+'.':f.status==='principal'?'Đã lưu và trình Hiệu trưởng.':'Đã phê duyệt kết quả cuối cùng.'):'Đã trả lại phiếu cho cá nhân hoàn thiện.')}\nfunction exportCSV(){const rows=[['Họ tên','Chức vụ','Tổ','Đơn vị','Kỳ','Điểm tự chấm','Điểm cấp chấm đầu tiên','Trạng thái','Xếp loại cuối cùng'],...visible().map(f=>{const p=person(f.owner);return[p.name,roles[p.role],p.team,campuses[p.campus],period,sum(f.scores),f.reviews[0]?.score??'',statuses[f.status],f.status==='done'?f.reviews.at(-1).level:'']})];const csv='\\uFEFF'+rows.map(r=>r.map(v=>'\"'+String(v).replaceAll('\"','\"\"')+'\"').join(',')).join('\\r\\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='DGVC_'+period+'.csv';a.click();URL.revokeObjectURL(url)}\n$('actor').innerHTML=people.map(p=>'<option value=\"'+p.id+'\">'+E(p.name)+' · '+p.role+'</option>').join('');$('actor').value=actor.id;$('actor').onchange=()=>{actor=person($('actor').value);go('home')};\n$('period').innerHTML=Array.from({length:18},(_,i)=>{const d=new Date(2026,11-i,1),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');return '<option value=\"'+k+'\">Tháng '+(d.getMonth()+1)+'/'+d.getFullYear()+'</option>'}).join('');$('period').value=period;$('period').onchange=()=>{period=$('period').value;go('home')};render();\n","criteria":"/* Bộ tiêu chí từ trang TIEU_CHI của QUẢN LÝ ĐÁNH GIÁ VIÊN CHỨC.xlsx; chỉ trích xuất tiêu chí, không gồm hồ sơ nhân sự. */\nconst criterionGroups = {\n  \"TAT_CA\": [\n    [\n      \"Phẩm chất chính trị, đạo đức nghề nghiệp, lối sống\",\n      10,\n      \"CHUNG01\",\n      \"TIÊU CHÍ CHUNG\",\n      \"Chấp hành chủ trương; đạo đức, quy tắc ứng xử; tinh thần nêu gương\",\n      \"common\"\n    ],\n    [\n      \"Chấp hành kỷ luật, kỷ cương, nội quy, quy chế\",\n      7,\n      \"CHUNG02\",\n      \"TIÊU CHÍ CHUNG\",\n      \"Ngày công; giờ giấc; quy chế làm việc; quy định của đơn vị\",\n      \"common\"\n    ],\n    [\n      \"Năng lực chuyên môn, nghiệp vụ theo vị trí việc làm\",\n      6,\n      \"CHUNG03\",\n      \"TIÊU CHÍ CHUNG\",\n      \"Kết quả thực hiện nghiệp vụ; hồ sơ; sản phẩm công việc\",\n      \"common\"\n    ],\n    [\n      \"Tinh thần trách nhiệm, phối hợp, thái độ phục vụ\",\n      4,\n      \"CHUNG04\",\n      \"TIÊU CHÍ CHUNG\",\n      \"Phối hợp công tác; phản hồi; trách nhiệm với nhiệm vụ được giao\",\n      \"common\"\n    ],\n    [\n      \"Đổi mới, sáng tạo, chuyển đổi số\",\n      3,\n      \"CHUNG05\",\n      \"TIÊU CHÍ CHUNG\",\n      \"Ứng dụng CNTT; cải tiến cách làm; sản phẩm số\",\n      \"common\"\n    ]\n  ],\n  \"GIAO_VIEN\": [\n    [\n      \"Thực hiện chương trình, kế hoạch giáo dục, định mức giảng dạy\",\n      10,\n      \"GV01\",\n      \"CHUYÊN MÔN\",\n      \"Kế hoạch giáo dục; phân phối chương trình; sổ theo dõi; TKB\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng giờ dạy, phương pháp và tổ chức hoạt động học\",\n      10,\n      \"GV02\",\n      \"CHUYÊN MÔN\",\n      \"Dự giờ; kiểm tra chuyên môn; kế hoạch bài dạy; sản phẩm học tập\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, đánh giá học sinh đúng quy định\",\n      7,\n      \"GV03\",\n      \"CHUYÊN MÔN\",\n      \"Ma trận/đề; điểm; nhận xét; hồ sơ kiểm tra đánh giá\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng bộ môn và sự tiến bộ của học sinh\",\n      15,\n      \"GV04\",\n      \"CHẤT LƯỢNG\",\n      \"Chỉ tiêu đầu năm; kết quả định kỳ; mức tiến bộ; phân tích chất lượng\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ chuyên môn, kế hoạch bài dạy, dữ liệu\",\n      5,\n      \"GV05\",\n      \"CHUYÊN MÔN\",\n      \"Hồ sơ chuyên môn; dữ liệu ngành; kế hoạch bài dạy\",\n      \"job\"\n    ],\n    [\n      \"Sinh hoạt chuyên môn, dự giờ, chuyên đề, tự bồi dưỡng\",\n      5,\n      \"GV06\",\n      \"PHÁT TRIỂN CHUYÊN MÔN\",\n      \"Biên bản tổ; chuyên đề; chứng nhận/bài thu hoạch bồi dưỡng\",\n      \"job\"\n    ],\n    [\n      \"Bồi dưỡng học sinh giỏi, phụ đạo học sinh chưa đạt theo phân công\",\n      5,\n      \"GV07\",\n      \"CHẤT LƯỢNG\",\n      \"Kế hoạch; danh sách; kết quả bồi dưỡng/phụ đạo\",\n      \"job\"\n    ],\n    [\n      \"Ứng dụng CNTT, chuyển đổi số, đổi mới chuyên môn\",\n      4,\n      \"GV08\",\n      \"ĐỔI MỚI\",\n      \"Học liệu số; LMS; phần mềm; sản phẩm đổi mới\",\n      \"job\"\n    ],\n    [\n      \"Nhiệm vụ kiêm nhiệm và nhiệm vụ khác được giao\",\n      5,\n      \"GV09\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Quyết định/phân công; sản phẩm; báo cáo kết quả\",\n      \"job\"\n    ],\n    [\n      \"Tiến độ, chất lượng, hiệu quả tổng thể nhiệm vụ\",\n      4,\n      \"GV10\",\n      \"HIỆU QUẢ\",\n      \"Bảng giao nhiệm vụ; kết quả hoàn thành; báo cáo\",\n      \"job\"\n    ]\n  ],\n  \"GVCN\": [\n    [\n      \"Thực hiện chương trình và kế hoạch giáo dục\",\n      7,\n      \"GVCN01\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch giáo dục; tiến độ chương trình\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng giờ dạy\",\n      7,\n      \"GVCN02\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Dự giờ; kiểm tra chuyên môn; kế hoạch bài dạy\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, đánh giá học sinh\",\n      5,\n      \"GVCN03\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Đề/ma trận; điểm; nhận xét; hồ sơ đánh giá\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng bộ môn và sự tiến bộ của học sinh\",\n      12,\n      \"GVCN04\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Chỉ tiêu; kết quả định kỳ; mức tiến bộ của học sinh\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ chuyên môn\",\n      4,\n      \"GVCN05\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Hồ sơ; kế hoạch bài dạy; dữ liệu\",\n      \"job\"\n    ],\n    [\n      \"Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng\",\n      4,\n      \"GVCN06\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Biên bản tổ; chuyên đề; bồi dưỡng thường xuyên\",\n      \"job\"\n    ],\n    [\n      \"Bồi dưỡng HSG, phụ đạo học sinh theo phân công\",\n      3,\n      \"GVCN07\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch; kết quả bồi dưỡng/phụ đạo\",\n      \"job\"\n    ],\n    [\n      \"Đổi mới, chuyển đổi số trong dạy học\",\n      3,\n      \"GVCN08\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Học liệu số; sản phẩm CNTT; đổi mới phương pháp\",\n      \"job\"\n    ],\n    [\n      \"Xây dựng và thực hiện kế hoạch chủ nhiệm\",\n      2,\n      \"GVCN09\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Kế hoạch chủ nhiệm; theo dõi thực hiện\",\n      \"job\"\n    ],\n    [\n      \"Duy trì sĩ số, chuyên cần, nền nếp lớp\",\n      3,\n      \"GVCN10\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Sổ theo dõi; sĩ số; chuyên cần; nền nếp\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng học tập và sự tiến bộ chung của lớp\",\n      4,\n      \"GVCN11\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Kết quả học tập; so sánh đầu năm/cuối kỳ; HS tiến bộ\",\n      \"job\"\n    ],\n    [\n      \"Rèn luyện, đạo đức, kỹ năng sống\",\n      3,\n      \"GVCN12\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Kết quả rèn luyện; hoạt động giáo dục; xử lý vi phạm\",\n      \"job\"\n    ],\n    [\n      \"Hỗ trợ học sinh có khó khăn hoặc vi phạm\",\n      2,\n      \"GVCN13\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Hồ sơ hỗ trợ; biên bản; kế hoạch phối hợp\",\n      \"job\"\n    ],\n    [\n      \"Phối hợp giáo viên bộ môn và cha mẹ học sinh\",\n      2,\n      \"GVCN14\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Trao đổi; họp CMHS; phối hợp GVBM\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ, dữ liệu và báo cáo chủ nhiệm\",\n      2,\n      \"GVCN15\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Hồ sơ chủ nhiệm; báo cáo; dữ liệu học sinh\",\n      \"job\"\n    ],\n    [\n      \"Tổ chức hoạt động lớp, hoạt động trải nghiệm\",\n      2,\n      \"GVCN16\",\n      \"CÔNG TÁC CHỦ NHIỆM\",\n      \"Kế hoạch; hình ảnh/sản phẩm; kết quả hoạt động\",\n      \"job\"\n    ],\n    [\n      \"Nhiệm vụ kiêm nhiệm và nhiệm vụ khác được giao\",\n      5,\n      \"GVCN17\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Phân công; sản phẩm; báo cáo kết quả\",\n      \"job\"\n    ]\n  ],\n  \"NHAN_VIEN\": [\n    [\n      \"Hoàn thành khối lượng nhiệm vụ theo vị trí việc làm\",\n      20,\n      \"NV01\",\n      \"NHIỆM VỤ VỊ TRÍ VIỆC LÀM\",\n      \"Kế hoạch; phân công; sản phẩm công việc\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng, độ chính xác của hồ sơ/sản phẩm\",\n      15,\n      \"NV02\",\n      \"CHẤT LƯỢNG\",\n      \"Hồ sơ; chứng từ; sổ sách; sản phẩm nghiệp vụ\",\n      \"job\"\n    ],\n    [\n      \"Hoàn thành công việc đúng tiến độ, thời hạn\",\n      10,\n      \"NV03\",\n      \"TIẾN ĐỘ\",\n      \"Lịch công tác; thời hạn báo cáo; hồ sơ giao nhận\",\n      \"job\"\n    ],\n    [\n      \"Thực hiện đúng quy trình, quy định chuyên môn\",\n      5,\n      \"NV04\",\n      \"NGHIỆP VỤ\",\n      \"Quy trình; biên bản kiểm tra; hồ sơ nghiệp vụ\",\n      \"job\"\n    ],\n    [\n      \"Quản lý hồ sơ, tài sản, dữ liệu thuộc lĩnh vực phụ trách\",\n      5,\n      \"NV05\",\n      \"QUẢN LÝ\",\n      \"Sổ theo dõi; hồ sơ; dữ liệu; kiểm kê\",\n      \"job\"\n    ],\n    [\n      \"Tham mưu Ban Giám hiệu trong lĩnh vực phụ trách\",\n      4,\n      \"NV06\",\n      \"THAM MƯU\",\n      \"Đề xuất; báo cáo; kết quả tham mưu\",\n      \"job\"\n    ],\n    [\n      \"Phối hợp với giáo viên và các bộ phận\",\n      4,\n      \"NV07\",\n      \"PHỐI HỢP\",\n      \"Kết quả phối hợp; phản hồi công việc\",\n      \"job\"\n    ],\n    [\n      \"Ứng dụng CNTT, chuyển đổi số\",\n      3,\n      \"NV08\",\n      \"ĐỔI MỚI\",\n      \"Phần mềm; dữ liệu số; cải tiến quy trình\",\n      \"job\"\n    ],\n    [\n      \"Nhiệm vụ đột xuất, nhiệm vụ khác\",\n      2,\n      \"NV09\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Phân công; sản phẩm; báo cáo\",\n      \"job\"\n    ],\n    [\n      \"Hiệu quả tổng thể công việc được giao\",\n      2,\n      \"NV10\",\n      \"HIỆU QUẢ\",\n      \"Kết quả cuối cùng; mức độ đáp ứng yêu cầu\",\n      \"job\"\n    ]\n  ],\n  \"TO_TRUONG\": [\n    [\n      \"Thực hiện chương trình và nhiệm vụ giảng dạy\",\n      6,\n      \"TT01\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch; tiến độ chương trình\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng giờ dạy\",\n      6,\n      \"TT02\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Dự giờ; kiểm tra; kế hoạch bài dạy\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, đánh giá học sinh\",\n      4,\n      \"TT03\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Đề/ma trận; điểm; nhận xét\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng bộ môn và sự tiến bộ của học sinh\",\n      10,\n      \"TT04\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Chỉ tiêu; kết quả; mức tiến bộ\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ chuyên môn\",\n      3,\n      \"TT05\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Hồ sơ; kế hoạch bài dạy; dữ liệu\",\n      \"job\"\n    ],\n    [\n      \"Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng\",\n      4,\n      \"TT06\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Biên bản; chuyên đề; bồi dưỡng\",\n      \"job\"\n    ],\n    [\n      \"Bồi dưỡng HSG, phụ đạo học sinh\",\n      3,\n      \"TT07\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch; kết quả theo phân công\",\n      \"job\"\n    ],\n    [\n      \"Đổi mới, chuyển đổi số\",\n      4,\n      \"TT08\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Học liệu số; sản phẩm đổi mới\",\n      \"job\"\n    ],\n    [\n      \"Xây dựng và tổ chức thực hiện kế hoạch tổ\",\n      4,\n      \"TT09\",\n      \"QUẢN LÝ TỔ\",\n      \"Kế hoạch tổ; tiến độ; kết quả\",\n      \"job\"\n    ],\n    [\n      \"Tổ chức sinh hoạt chuyên môn\",\n      3,\n      \"TT10\",\n      \"QUẢN LÝ TỔ\",\n      \"Biên bản; nội dung sinh hoạt; sản phẩm\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, hỗ trợ giáo viên trong tổ\",\n      3,\n      \"TT11\",\n      \"QUẢN LÝ TỔ\",\n      \"Kế hoạch kiểm tra; góp ý; hỗ trợ chuyên môn\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng các môn học thuộc tổ phụ trách\",\n      6,\n      \"TT12\",\n      \"QUẢN LÝ TỔ\",\n      \"Chỉ tiêu; kết quả; phân tích chất lượng các môn của tổ\",\n      \"job\"\n    ],\n    [\n      \"Chuyên đề, nghiên cứu bài học\",\n      2,\n      \"TT13\",\n      \"QUẢN LÝ TỔ\",\n      \"Chuyên đề; biên bản; sản phẩm nghiên cứu bài học\",\n      \"job\"\n    ],\n    [\n      \"Tổ chức bồi dưỡng HSG, phụ đạo và nâng chất lượng\",\n      2,\n      \"TT14\",\n      \"QUẢN LÝ TỔ\",\n      \"Kế hoạch; phân công; kết quả\",\n      \"job\"\n    ],\n    [\n      \"Quản lý chương trình, hồ sơ, dữ liệu của tổ\",\n      2,\n      \"TT15\",\n      \"QUẢN LÝ TỔ\",\n      \"Hồ sơ tổ; dữ liệu; tiến độ chương trình\",\n      \"job\"\n    ],\n    [\n      \"Xây dựng đội ngũ, đoàn kết và phối hợp trong tổ\",\n      2,\n      \"TT16\",\n      \"QUẢN LÝ TỔ\",\n      \"Phân công; phối hợp; hỗ trợ giáo viên\",\n      \"job\"\n    ],\n    [\n      \"Tham mưu Ban Giám hiệu\",\n      1,\n      \"TT17\",\n      \"QUẢN LÝ TỔ\",\n      \"Đề xuất; báo cáo; kết quả tham mưu\",\n      \"job\"\n    ],\n    [\n      \"Nhiệm vụ kiêm nhiệm và nhiệm vụ khác\",\n      5,\n      \"TT18\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Phân công; sản phẩm; báo cáo\",\n      \"job\"\n    ]\n  ],\n  \"TO_PHO\": [\n    [\n      \"Thực hiện chương trình và nhiệm vụ giảng dạy\",\n      7,\n      \"TP01\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch; tiến độ chương trình\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng giờ dạy\",\n      7,\n      \"TP02\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Dự giờ; kiểm tra; kế hoạch bài dạy\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, đánh giá học sinh\",\n      5,\n      \"TP03\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Đề/ma trận; điểm; nhận xét\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng bộ môn và sự tiến bộ của học sinh\",\n      11,\n      \"TP04\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Chỉ tiêu; kết quả; mức tiến bộ\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ chuyên môn\",\n      3,\n      \"TP05\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Hồ sơ; kế hoạch bài dạy; dữ liệu\",\n      \"job\"\n    ],\n    [\n      \"Sinh hoạt chuyên môn, chuyên đề, bồi dưỡng\",\n      4,\n      \"TP06\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Biên bản; chuyên đề; bồi dưỡng\",\n      \"job\"\n    ],\n    [\n      \"Bồi dưỡng HSG, phụ đạo học sinh\",\n      4,\n      \"TP07\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Kế hoạch; kết quả theo phân công\",\n      \"job\"\n    ],\n    [\n      \"Đổi mới, chuyển đổi số\",\n      4,\n      \"TP08\",\n      \"CHUYÊN MÔN CÁ NHÂN\",\n      \"Học liệu số; sản phẩm đổi mới\",\n      \"job\"\n    ],\n    [\n      \"Thực hiện nhiệm vụ quản lý được phân công\",\n      4,\n      \"TP09\",\n      \"QUẢN LÝ TỔ\",\n      \"Phân công; kế hoạch; kết quả\",\n      \"job\"\n    ],\n    [\n      \"Tham gia điều hành sinh hoạt chuyên môn\",\n      3,\n      \"TP10\",\n      \"QUẢN LÝ TỔ\",\n      \"Biên bản; nội dung sinh hoạt\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, hỗ trợ giáo viên theo phân công\",\n      3,\n      \"TP11\",\n      \"QUẢN LÝ TỔ\",\n      \"Kiểm tra; góp ý; hỗ trợ chuyên môn\",\n      \"job\"\n    ],\n    [\n      \"Theo dõi và góp phần nâng chất lượng tổ/lĩnh vực được giao\",\n      5,\n      \"TP12\",\n      \"QUẢN LÝ TỔ\",\n      \"Chỉ tiêu; phân tích chất lượng; giải pháp\",\n      \"job\"\n    ],\n    [\n      \"Chuyên đề, nghiên cứu bài học\",\n      2,\n      \"TP13\",\n      \"QUẢN LÝ TỔ\",\n      \"Chuyên đề; biên bản; sản phẩm\",\n      \"job\"\n    ],\n    [\n      \"Hồ sơ, dữ liệu, báo cáo theo phân công\",\n      2,\n      \"TP14\",\n      \"QUẢN LÝ TỔ\",\n      \"Hồ sơ; dữ liệu; báo cáo\",\n      \"job\"\n    ],\n    [\n      \"Phối hợp với Tổ trưởng và Ban Giám hiệu\",\n      1,\n      \"TP15\",\n      \"QUẢN LÝ TỔ\",\n      \"Kết quả phối hợp; báo cáo; tham mưu\",\n      \"job\"\n    ],\n    [\n      \"Nhiệm vụ kiêm nhiệm và nhiệm vụ khác\",\n      5,\n      \"TP16\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Phân công; sản phẩm; báo cáo\",\n      \"job\"\n    ]\n  ],\n  \"TO_TRUONG_VP\": [\n    [\n      \"Xây dựng kế hoạch và tổ chức hoạt động của tổ Văn phòng\",\n      10,\n      \"VP01\",\n      \"KẾ HOẠCH\",\n      \"Kế hoạch tháng; lịch công việc; phân công cụ thể\",\n      \"job\"\n    ],\n    [\n      \"Điều hành, phân công, kiểm tra nhiệm vụ thành viên\",\n      12,\n      \"VP02\",\n      \"ĐIỀU HÀNH\",\n      \"Bảng giao việc; biên bản họp tổ; kết quả kiểm tra\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng thực hiện nhiệm vụ chuyên môn cá nhân\",\n      15,\n      \"VP03\",\n      \"CHUYÊN MÔN\",\n      \"Sản phẩm công việc; hồ sơ nghiệp vụ; tiến độ và chất lượng\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng và tiến độ công việc chung của tổ\",\n      12,\n      \"VP04\",\n      \"HIỆU QUẢ TỔ\",\n      \"Báo cáo tiến độ; kết quả nhiệm vụ tổ; công việc đúng hạn\",\n      \"job\"\n    ],\n    [\n      \"Quản lý hồ sơ, dữ liệu, báo cáo của tổ\",\n      8,\n      \"VP05\",\n      \"HỒ SƠ\",\n      \"Hồ sơ tổ; báo cáo; dữ liệu cập nhật\",\n      \"job\"\n    ],\n    [\n      \"Phối hợp, hỗ trợ thành viên và các phân hiệu\",\n      6,\n      \"VP06\",\n      \"PHỐI HỢP\",\n      \"Biên bản phối hợp; phản hồi; kết quả hỗ trợ\",\n      \"job\"\n    ],\n    [\n      \"Đổi mới, chuyển đổi số và tham mưu giải pháp\",\n      7,\n      \"VP07\",\n      \"ĐỔI MỚI\",\n      \"Sáng kiến; quy trình số; đề xuất đã áp dụng\",\n      \"job\"\n    ]\n  ],\n  \"TO_PHO_VP\": [\n    [\n      \"Tham gia xây dựng và thực hiện kế hoạch tổ\",\n      8,\n      \"PVP01\",\n      \"KẾ HOẠCH\",\n      \"Kế hoạch; phần việc được phân công; báo cáo\",\n      \"job\"\n    ],\n    [\n      \"Chất lượng nhiệm vụ chuyên môn cá nhân\",\n      20,\n      \"PVP02\",\n      \"CHUYÊN MÔN\",\n      \"Hồ sơ nghiệp vụ; sản phẩm công việc; tiến độ\",\n      \"job\"\n    ],\n    [\n      \"Theo dõi, đôn đốc nhiệm vụ được phân công\",\n      12,\n      \"PVP03\",\n      \"ĐÔN ĐỐC\",\n      \"Lịch nhiệm vụ; kết quả nhắc việc; tiến độ\",\n      \"job\"\n    ],\n    [\n      \"Kiểm tra, hỗ trợ và phối hợp công việc trong tổ\",\n      10,\n      \"PVP04\",\n      \"PHỐI HỢP\",\n      \"Phiếu kiểm tra; biên bản; phản hồi\",\n      \"job\"\n    ],\n    [\n      \"Quản lý hồ sơ, báo cáo, dữ liệu thuộc nhiệm vụ\",\n      10,\n      \"PVP05\",\n      \"HỒ SƠ\",\n      \"Hồ sơ; báo cáo; dữ liệu có đối soát\",\n      \"job\"\n    ],\n    [\n      \"Ứng dụng CNTT, tham mưu cải tiến công việc\",\n      5,\n      \"PVP06\",\n      \"ĐỔI MỚI\",\n      \"Công cụ số; giải pháp cải tiến\",\n      \"job\"\n    ],\n    [\n      \"Điều hành thay Tổ trưởng và nhiệm vụ được giao\",\n      5,\n      \"PVP07\",\n      \"NHIỆM VỤ KHÁC\",\n      \"Phân công/ủy quyền; kết quả thực hiện\",\n      \"job\"\n    ]\n  ],\n  \"PHT\": [\n    [\n      \"Tham mưu, chỉ đạo và quản lý lĩnh vực được phân công\",\n      25,\n      \"PHT01\",\n      \"NHIEM_VU\",\n      \"\",\n      \"job\"\n    ],\n    [\n      \"Tổ chức kiểm tra, giám sát, hỗ trợ chuyên môn và hoạt động giáo dục\",\n      20,\n      \"PHT02\",\n      \"NHIEM_VU\",\n      \"\",\n      \"job\"\n    ],\n    [\n      \"Quản lý hồ sơ, dữ liệu, chuyển đổi số và báo cáo theo lĩnh vực phụ trách\",\n      15,\n      \"PHT03\",\n      \"NHIEM_VU\",\n      \"\",\n      \"job\"\n    ],\n    [\n      \"Phối hợp với Hiệu trưởng, tổ chuyên môn và cha mẹ học sinh trong xử lý công việc\",\n      10,\n      \"PHT04\",\n      \"NHIEM_VU\",\n      \"\",\n      \"job\"\n    ]\n  ]\n};\n","styles":":root{--navy:#102c49;--navy2:#163957;--accent:#087f78;--ink:#18334a;--muted:#627588;--bg:#f4f7fa;--line:#dfe7ee;--white:#fff;--green:#16734b;--amber:#9a600a;font-family:Inter,\"Segoe UI\",Arial,sans-serif;color:var(--ink);background:var(--bg);font-size:16px}*{box-sizing:border-box}body{margin:0}button,input,select,textarea{font:inherit}button,select{cursor:pointer}button{border:0}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #43bdb4;outline-offset:2px}.shell{display:grid;grid-template-columns:246px minmax(0,1fr);min-height:100vh}.sidebar{background:var(--navy);color:#e8f2fb;padding:26px 16px;position:sticky;top:0;height:100vh;display:flex;flex-direction:column}.brand{display:flex;align-items:center;gap:10px;padding:0 2px 34px;white-space:nowrap}.logo{width:39px;height:39px;border:1px solid #77c8b8;background:#216b71;color:white;border-radius:10px;display:grid;place-items:center;font-weight:800;letter-spacing:-1px}.brand strong{font-size:13px;letter-spacing:.3px}.brand small{display:block;font-size:10px;color:#bed0e0;letter-spacing:.8px;margin-top:5px}.side-label{font-size:11px;font-weight:700;color:#a2b8ca;letter-spacing:1.2px;padding:0 12px 12px}.nav-btn{display:flex;width:100%;color:#c9d9e8;background:transparent;text-align:left;align-items:center;gap:11px;border-radius:8px;padding:13px 12px;margin-bottom:4px;font-size:14px;font-weight:500}.nav-btn:hover,.nav-btn.active{background:#28536e;color:white}.nav-btn.active{box-shadow:inset 3px 0 #60d5bd}.nav-icon{font-size:18px;line-height:1;width:22px;text-align:center}.nav-count{margin-left:auto;background:#087f78;border-radius:99px;padding:3px 8px;font-size:12px}.sidebar-bottom{margin-top:auto;border-top:1px solid #34536d;padding:18px 10px;font-size:13px;color:#c0d5e2;line-height:1.9}.sidebar-bottom small{color:#8ea9bb}.demo-dot{display:inline-block;border-radius:50%;background:#eab85e;width:8px;height:8px;margin-right:6px}.topbar{padding:17px 30px;border-bottom:1px solid var(--line);background:white;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:83px}.crumb{font-size:12px;color:var(--muted)}.school-title{font-weight:700;margin-top:5px;font-size:17px}.top-controls{display:flex;gap:19px;align-items:center}.period-label{font-size:12px;color:var(--muted);display:grid;gap:4px}.account{display:flex;gap:10px;align-items:center;border-left:1px solid var(--line);padding-left:19px}.account label{display:grid;gap:4px}.account small{font-size:12px;color:var(--muted)}.account select{max-width:238px}.avatar{display:grid;place-items:center;width:39px;height:39px;border-radius:50%;background:#dcefeb;color:#087569;font-weight:700;flex:none}.topbar select{font-size:13px;padding:5px 24px 5px 8px;border:1px solid var(--line);border-radius:6px;background:white;color:var(--ink)}.menu{display:none}.content{max-width:1440px;margin:auto;padding:30px}.eyebrow{text-transform:uppercase;letter-spacing:1.5px;font-size:12px;font-weight:750;color:var(--accent);margin:0 0 9px}.page-heading{display:flex;justify-content:space-between;align-items:center;gap:20px;margin-bottom:23px}h1{font-size:29px;letter-spacing:-.6px;margin:0 0 8px}h2{font-size:18px;margin:0}h3{font-size:16px;margin:0}p{line-height:1.6;margin:0}.sub{color:var(--muted);font-size:14px}.button{background:var(--accent);color:white;padding:11px 16px;border-radius:8px;font-size:14px;font-weight:650;white-space:nowrap}.button:hover{background:#066661}.button.secondary{background:white;color:var(--ink);border:1px solid var(--line)}.button.secondary:hover{background:#eef5f7}.button.danger{background:#fff4f2;color:#a43434;border:1px solid #f5c8c2}.button:disabled{opacity:.55;cursor:not-allowed}.notice{border:1px solid #bcdedb;background:#eaf6f3;border-radius:8px;display:flex;gap:12px;padding:12px 16px;margin-bottom:24px;color:#245f59;font-size:13px;line-height:1.6}.notice strong{color:#14564f}.metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px;margin-bottom:22px}.metric{background:white;border:1px solid var(--line);border-radius:11px;padding:18px;min-height:126px}.metric-head{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px;color:var(--muted);font-weight:550}.metric-icon{display:grid;place-items:center;width:35px;height:35px;border-radius:9px;background:#e8f3f4;color:#087f78;font-size:18px}.metric .number{font-size:32px;font-weight:750;margin:10px 0 5px;letter-spacing:-1px}.metric small{font-size:12px;color:var(--muted)}.card{background:white;border:1px solid var(--line);border-radius:11px;padding:20px;margin-bottom:20px}.card-header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}.two{display:grid;grid-template-columns:1.1fr 1fr;gap:19px}.flow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:13px 0;border-bottom:1px solid #ecf0f3}.flow:last-child{border:0}.flow-label{font-size:13px;font-weight:650;flex-basis:100%;margin-bottom:4px}.step{padding:7px 10px;background:#f1f5f8;border-radius:6px;font-size:12px;white-space:nowrap;font-weight:600}.step.final{background:#dff1eb;color:var(--green)}.arrow{color:#94a8b6}.bar-row{margin:18px 0}.bar-label{display:flex;justify-content:space-between;font-size:13px;gap:8px;margin-bottom:8px}.bar{height:8px;background:#e9eff3;border-radius:6px;overflow:hidden}.bar>i{display:block;background:#168c83;height:100%;border-radius:6px}.table-wrap{overflow:auto}.table{width:100%;border-collapse:collapse;min-width:620px;text-align:left}.table th{font-size:12px;color:var(--muted);font-weight:650;letter-spacing:.2px;background:#f5f8fa;padding:12px 10px}.table td{font-size:14px;padding:15px 10px;border-bottom:1px solid #edf1f4;vertical-align:middle}.table tr:last-child td{border-bottom:0}.table td small{display:block;color:var(--muted);font-size:12px;margin-top:5px}.badge{display:inline-block;padding:5px 9px;border-radius:20px;font-size:12px;font-weight:650;white-space:nowrap;background:#e9edf1;color:#566b7b}.badge.team{background:#fff0d6;color:#966207}.badge.vp{background:#dfebfd;color:#265eab}.badge.principal{background:#eee6fb;color:#7951aa}.badge.done{background:#e1f3e8;color:#24734b}.badge.return{background:#ffe7e3;color:#a04033}.link{background:none;color:var(--accent);font-size:13px;font-weight:650;padding:6px}.filters{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:15px}input,select,textarea{border:1px solid #cedae4;border-radius:7px;color:var(--ink);background:#fff;padding:10px 12px}input[type=search]{min-width:210px;flex:1}textarea{width:100%;resize:vertical;min-height:80px}.empty{padding:30px;text-align:center;color:var(--muted);font-size:14px}.formgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.field{display:grid;gap:7px;font-size:14px;margin-bottom:16px}.field label{font-weight:650}.score-box{background:#e8f5f2;border-radius:9px;padding:14px 16px;display:flex;justify-content:space-between;align-items:center;margin:15px 0}.score-box strong{font-size:25px;color:var(--accent)}.score-input{width:85px;padding:8px}.actions{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:17px}dialog{border:1px solid var(--line);border-radius:12px;padding:0;width:min(790px,96vw);max-height:90vh;color:var(--ink);box-shadow:0 20px 100px #0b223b40}dialog::backdrop{background:#102c4988}.modal-head{position:sticky;top:0;background:white;z-index:1;padding:20px 24px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;gap:10px}.modal-body{padding:24px}.close{background:#edf2f6;border-radius:7px;padding:7px 12px;color:var(--ink)}.timeline{border-left:2px solid #cbdde3;margin:12px 0 10px 4px;padding-left:16px}.timeline-item{margin-bottom:15px;font-size:14px}.timeline-item small{display:block;color:var(--muted);margin-top:4px}.detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:12px;background:#f5f8fa;border-radius:8px;margin-bottom:18px}.detail-grid small{display:block;color:var(--muted);margin-bottom:5px}.tag{display:inline-block;background:#e2f1ed;color:#1d7469;border-radius:5px;padding:4px 7px;font-size:12px}footer{padding:10px 30px 26px;color:#7b8e9e;font-size:12px}#toast{position:fixed;bottom:24px;right:24px;max-width:330px;background:#15384b;color:white;padding:14px 18px;border-radius:8px;z-index:10;display:none;box-shadow:0 8px 24px #14364c44}.role-card{border-left:3px solid var(--accent);padding-left:12px}.muted{color:var(--muted)}.campus-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.campus{border:1px solid var(--line);border-radius:9px;padding:15px}.campus strong{display:block;margin-bottom:8px}.record-section{margin:17px 0}.record-section p{white-space:pre-wrap;font-size:14px}.signature{display:none}\n@media(max-width:1050px){.shell{grid-template-columns:205px minmax(0,1fr)}.sidebar{padding:25px 12px}.brand strong{font-size:11px}.brand small{font-size:9px}.content{padding:22px}.topbar{padding:15px 22px}.metrics{grid-template-columns:repeat(2,1fr)}.two{grid-template-columns:1fr}.top-controls{gap:10px}.account{padding-left:10px}.account select{max-width:200px}}\n@media(max-width:720px){.shell{display:block}.sidebar{display:none;position:fixed;z-index:5;width:245px;height:100dvh;box-shadow:8px 0 35px #152e4d55}body.menu-open .sidebar{display:flex}.menu{display:block;background:#edf5f6;color:var(--ink);border-radius:6px;padding:8px 12px}.topbar{flex-wrap:wrap;gap:12px;padding:14px}.top-controls{width:100%;justify-content:space-between}.account select{max-width:170px}.topbar .school-title{font-size:15px}.period-label{min-width:100px}.content{padding:18px 13px}.page-heading{align-items:flex-start;flex-wrap:wrap}h1{font-size:24px}.metrics{gap:10px}.metric{padding:13px;min-height:112px}.metric-head{font-size:12px}.metric .number{font-size:26px}.card{padding:15px}.formgrid,.detail-grid,.campus-grid{grid-template-columns:1fr}.modal-head,.modal-body{padding:15px}.filters input[type=search]{width:100%}.table{min-width:580px}}\n\n.form-error{position:sticky;top:0;z-index:1;padding:12px 15px;margin:0 0 16px;border:1px solid #edc4bd;background:#fff0ed;color:#9b3126;border-radius:8px;font-weight:600;font-size:14px}.form-error[hidden]{display:none}.score-input{background:#f2fbf9;border-color:#5cb9ac;font-weight:650;text-align:center}.score-input:invalid{background:#fff0ed;border-color:#b8493a}\n/* A4 print-only document, independent from the application dialog. */\n#printRoot{display:none}\n@page{size:A4 portrait;margin:16mm 15mm}\n@media print{\n html,body{margin:0!important;padding:0!important;width:auto!important;height:auto!important;overflow:visible!important;background:white!important;color:black!important}\n body> :not(#printRoot){display:none!important}\n #printRoot{display:block!important;width:100%;overflow:visible;position:static}\n .pdf-page{font-family:\"Times New Roman\",Times,serif;font-size:12pt;line-height:1.35;color:#000;background:#fff;overflow:visible}\n .pdf-header{display:grid;grid-template-columns:40% 60%;text-align:center;gap:0;font-size:11pt;margin-bottom:20pt;break-inside:avoid}\n .pdf-header>div{padding:0 4pt}.pdf-header span{font-size:11pt}.pdf-rule{width:40%;height:0;border-bottom:0.5pt solid #000;margin:5pt auto 0}\n .pdf-page h1{font-family:inherit;text-align:center;font-size:15pt;font-weight:bold;margin:0 0 4pt;letter-spacing:0;line-height:1.25}\n .pdf-page p{font-size:12pt;line-height:1.35;margin:3pt 0;white-space:normal}\n .pdf-page .pdf-period{text-align:center;font-weight:bold;margin-bottom:5pt}\n .pdf-page .pdf-demo{text-align:center;font-size:10pt;color:#444;margin-bottom:12pt}\n .pdf-info{display:grid;grid-template-columns:1fr 1fr;column-gap:10pt;margin:0 0 8pt;break-inside:avoid}\n .pdf-section{margin:11pt 0;overflow:visible}\n .pdf-section h3{font-size:12pt;line-height:1.3;margin:0 0 5pt;break-after:avoid;page-break-after:avoid}\n .pdf-table{border-collapse:collapse;table-layout:fixed;width:100%;font-size:11pt;line-height:1.25}\n .pdf-table th,.pdf-table td{border:0.5pt solid #555;padding:5pt 4pt;text-align:center;vertical-align:middle;overflow-wrap:anywhere}\n .pdf-table th{font-weight:bold}.pdf-table th:nth-child(1){width:8%}.pdf-table th:nth-child(2){width:47%}.pdf-table th:nth-child(3),.pdf-table th:nth-child(4),.pdf-table th:nth-child(5){width:15%}\n .pdf-table td:nth-child(2){text-align:left}.pdf-table thead{display:table-header-group}.pdf-table tr{break-inside:avoid;page-break-inside:avoid}.pdf-total{font-weight:bold}\n .pdf-page .pdf-note{white-space:pre-wrap;overflow-wrap:anywhere;margin:3pt 0 6pt;orphans:2;widows:2}\n .pdf-final{break-inside:avoid}\n .pdf-signatures{display:grid;grid-template-columns:repeat(var(--sign-count),minmax(0,1fr));gap:5pt;text-align:center;font-size:11pt;margin-top:18pt;break-inside:avoid;page-break-inside:avoid}\n .pdf-signatures>div{min-width:0;overflow-wrap:anywhere}.pdf-signatures p{font-size:10pt;font-style:italic}.pdf-sign-space{height:43mm}.pdf-signatures strong{display:block;font-size:11pt}\n}\n.criteria-intro{background:#e8f5f2;border-left:3px solid #087f78;padding:12px 15px;margin:14px 0;border-radius:6px}.criteria-intro .sub{margin-top:4px}.table .criteria-section th{background:#e1eef0;color:#16545b;font-size:13px;text-align:left;letter-spacing:.2px}.table .criterion-category{font-weight:600;color:#526b79;letter-spacing:.3px}.table .criterion-hint{font-size:12px;line-height:1.5;color:#627588}.pdf-table .criteria-section th{text-align:left; font-weight:bold;background:#eee}\n.top-signout{font-size:13px;font-weight:600;color:#087f78;text-decoration:none;white-space:nowrap}.account #actorName{font-size:14px;max-width:220px;overflow-wrap:anywhere}.nav-btn{text-decoration:none}.top-controls{flex-wrap:wrap}.button{text-decoration:none;display:inline-block}.card a.button{margin:5px 0}\n\n/* Batch review: visible selection and per-person confirmation. */\n.bulk-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin:0 0 14px;padding:12px 14px;border:1px solid #c4d5e1;border-radius:9px;background:#f4f8fc}\n.bulk-toolbar small{flex-basis:100%;font-size:13px;color:#526475}\n.bulk-toolbar span{font-weight:650}\n.bulk-toolbar .button:disabled{opacity:.5;cursor:not-allowed}\n.bulk-check{width:44px;text-align:center}\n.bulk-check input,#bulkCopyConfirm{width:18px;height:18px;accent-color:#176e79;vertical-align:middle;cursor:pointer}\n.bulk-review-table{min-width:680px}\n.bulk-review-table select{min-width:190px;max-width:220px;font-size:14px}\n.bulk-review-table textarea{min-width:170px;width:100%;font:inherit;resize:vertical;padding:7px;border:1px solid #c4d5e1;border-radius:6px}\n#bulkProgress{font-weight:600;margin-top:12px}\n\n.auth-gate .sidebar,.auth-gate .top-controls,.auth-gate .menu{display:none}\n.auth-gate .shell{display:block}\n.auth-card{max-width:560px;margin:36px auto;padding:26px}\n.auth-card h1{margin:10px 0}\n.auth-form{margin:20px 0;display:flex;flex-direction:column;gap:12px}\n.auth-form input{width:100%;font-size:16px}\n.auth-card .sub{line-height:1.6;margin:14px 0}\n.report-controls{display:flex;align-items:end;gap:12px;flex-wrap:wrap}\n.report-controls .field{margin:0;flex:1;min-width:150px}.report-controls .button{margin-bottom:2px}\n.report-table{min-width:800px}.report-table th{white-space:normal}.report-table td small{display:block}.report-table td:nth-child(2){min-width:135px}\n.report-table.multi td{min-width:80px}.report-table.multi th{min-width:65px}.report-table td:last-child{white-space:normal}\n@media print{\n @page reportLandscape{size:A4 landscape;margin:12mm}\n .report-print{page:reportLandscape}\n .report-print .report-table{min-width:0;font-size:8.5pt;width:100%;border-collapse:collapse;table-layout:auto;margin:7pt 0 13pt}\n .report-print .report-table th,.report-print .report-table td{border:0.5pt solid #666;padding:3pt;min-width:0!important;font-size:8.5pt;white-space:normal;overflow-wrap:anywhere;color:#000;background:#fff}\n .report-print .report-table thead{display:table-header-group}.report-print .report-table tr{break-inside:avoid}.report-print h3{break-after:avoid}\n .report-print .report-table small{font-size:7.5pt;color:#333}\n}\n.report-month-block{margin:14px 0 24px}.report-month-block h3{font-size:16px;color:#176e79;margin:8px 0}\n.report-five th,.report-five td{width:20%;white-space:normal;line-height:1.4}.report-five th{background:#e8f2f5;color:#174d56}\n@media print{.report-five{table-layout:fixed!important}.report-month-block h3{color:#000}.report-five th,.report-five td{font-size:10pt!important;padding:5pt!important}}\n\n.staff-select-all{display:grid;justify-items:center;gap:4px;white-space:nowrap;cursor:pointer}\n.staff-reset-preview{max-height:210px;overflow:auto;overflow-wrap:anywhere}\n\n.staff-group-table{min-width:385px}\n.staff-group-table th:not(:first-child),.staff-group-table td{text-align:right;font-variant-numeric:tabular-nums}\n.staff-group-table tbody th{background:transparent;border-bottom:1px solid #edf1f4}\n.staff-group-table tbody tr:last-child th{border-bottom:0}\n.staff-group-choice.link{text-align:left}\n.staff-group-choice[aria-pressed=\"true\"]{background:#dcefeb;color:#14564f;border-radius:6px}\n.admin-report-summary td:not(:first-child),.admin-report-summary th:not(:first-child){text-align:center}\n.admin-report-summary .pdf-total{font-weight:700}\n.admin-report-detail{min-width:1040px}\n.admin-report-detail th:first-child,.admin-report-detail td:first-child{text-align:center}\n@media print{\n .admin-month-print .admin-report-summary,.admin-month-print .admin-report-detail{table-layout:fixed}\n .admin-month-print .report-table th,.admin-month-print .report-table td{font-family:\"Times New Roman\",Times,serif;font-size:10pt;line-height:1.15;padding:4pt 3pt}\n .admin-month-print .admin-report-summary th:first-child{width:21%}\n .admin-month-print .admin-report-detail th:nth-child(1){width:4%}\n .admin-month-print .admin-report-detail th:nth-child(2){width:16%}\n .admin-month-print .admin-report-detail th:nth-child(3){width:11%}\n .admin-month-print .admin-report-detail th:nth-child(4){width:13%}\n .admin-month-print .sub{font-size:9pt;color:#000}\n .admin-month-print h3{margin:8pt 0 4pt;break-after:avoid}\n}\n","reportdata":"/* Pure report calculation, shared by server and isolated demo. */\nfunction reportMonths(from,to){\n if(!/^20\\d{2}-(0[1-9]|1[0-2])$/.test(from||'')||!/^20\\d{2}-(0[1-9]|1[0-2])$/.test(to||'')||from>to)return [];\n const r=[];let [y,m]=from.split('-').map(Number);\n while(r.length<12){const k=y+'-'+String(m).padStart(2,'0');if(k>to)break;r.push(k);if(k===to)return r;if(++m===13){m=1;y++}}\n return [];\n}\nfunction reportStage(a){return ['TT','TP'].includes(a.role)?'team':a.role==='PHT'?'vp':'principal'}\nfunction reportIncludes(a,p){\n if(p.role==='ADMIN'||p.role==='HT')return false;\n if(a.role==='HT')return true;\n if(a.role==='PHT')return p.campus===a.campus&&['GV','GVCN','NV','TT','TP'].includes(p.role);\n if(['TT','TP'].includes(a.role))return p.team===a.team&&['GV','GVCN','NV'].includes(p.role);\n return p.id===a.id&&['GV','GVCN','NV'].includes(a.role)\n}\nfunction buildReport(a,staff,forms,months){\n const stage=reportStage(a),peopleMap=new Map(staff.map(p=>[p.id,p])),scoped=staff.filter(p=>reportIncludes(a,p)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'vi'));\n const map=new Map(forms.map(f=>[f.owner+'|'+f.period,f]));\n const rows=scoped.map(p=>({id:p.id,name:p.name,role:p.role,team:p.team,campus:p.campus,active:p.active===undefined?true:!!p.active,months:months.map(month=>{\n  const f=map.get(p.id+'|'+month);\n  if(f?.legacy){const l=f.legacy,ls=l.levels,role=l.role,member=['GV','GVCN','NV'].includes(role),leader=['TT','TP'].includes(role),applies={team:member,vp:member||leader,principal:true},stepIdx={team:1,vp:2,principal:3},idx=stepIdx[stage];\n   const results={self:ls[0]?(ls[0]+(l.derived?.[0]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'};\n   for(const step of ['team','vp','principal']){const i=stepIdx[step];results[step]=!applies[step]?'Không áp dụng':ls[i]?(ls[i]+(i===1&&l.derived?.[1]?' (từ điểm gốc)':'')):'Thiếu dữ liệu nguồn'}\n   return {month,status:ls[idx]?'Đã đánh giá':'Đã duyệt; thiếu dữ liệu cấp',selfScore:l.scores[0],score:member?l.scores[1]:leader?l.scores[2]:l.finalScore,level:ls[idx],reviewer:null,results,legacy:true};\n  }\n  const r=f?.reviews?.find(x=>x.stage===stage);\n  const status=r?'Đã đánh giá':!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':f.status===stage?'Chờ đánh giá':'Chưa đến cấp';\n  // Reports deliberately omit private draft/return content and unreached PHT/TT score data.\n  const reached=!!r||f?.status===stage||stage==='principal'&&f&&!['draft','return'].includes(f.status);\n  const first=reached?f?.reviews?.[0]:null;\n  const selfScore=reached&&Array.isArray(f?.scores)?f.scores.reduce((s,n)=>s+Number(n),0):null;\n  const score=first&&Number.isFinite(first.score)?first.score:null;\n  const applies={team:['GV','GVCN','NV'].includes(p.role),vp:['GV','GVCN','NV','TT','TP'].includes(p.role),principal:true};\n  const self=reached&&f?.selfLevel?f.selfLevel:!f?'Chưa có phiếu':f.status==='draft'?'Chưa trình':f.status==='return'?'Đã trả lại':'Chưa đến cấp';\n  const results={self};for(const step of ['team','vp','principal'])results[step]=!applies[step]?'Không áp dụng':reached&&f?.reviews?.find(x=>x.stage===step)?.level||'Chưa đánh giá';\n  return {month,status,selfScore,score,level:r?.level||null,reviewer:r?peopleMap.get(r.by)?.name||'':null,results};\n })}));\n return {stage,months,rows};\n}\n","reportui":"let reportTicket=0,reportResult=null,reportMode='month',reportStart='',reportEnd='',reportOwner='',reportKey='';\nlet adminReportTicket=0,adminReportResult=null,adminReportCampus='all';\nfunction adminReportPage(){\n if(!actor.admin)return '<div class=\"card\">Không có quyền.</div>';\n adminReportResult=null;\n return heading('Quản trị','Báo cáo đánh giá theo tháng','Kỳ '+E(reportMonthTitle(period))+' · Chọn tháng ở thanh trên.')+\n  '<div class=\"card\"><div class=\"report-controls\"><div class=\"field\"><label for=\"adminReportCampus\">Phạm vi báo cáo</label><select id=\"adminReportCampus\" onchange=\"changeAdminReportCampus(this.value)\"><option value=\"all\">Toàn trường</option>'+\n  campuses.map((c,i)=>'<option value=\"'+i+'\"'+(adminReportCampus===String(i)?' selected':'')+'>'+E(c)+'</option>').join('')+\n  '</select></div><button class=\"button secondary\" onclick=\"refreshAdminReport()\">Cập nhật số liệu</button><button class=\"button\" id=\"adminReportPrint\" onclick=\"printAdminReport()\" disabled>In / lưu PDF</button></div>'+\n  '<p class=\"sub\">Thống kê theo kết quả xếp loại cuối cùng của Hiệu trưởng. Danh sách dựa trên hồ sơ nhân sự hiện tại và hồ sơ đã lưu của người đã nghỉ hoặc được xóa khỏi danh sách.</p></div>'+\n  '<div id=\"adminReportOutput\" aria-live=\"polite\"><div class=\"card\">Đang tải báo cáo…</div></div>';\n}\nasync function refreshAdminReport(){\n if(view!=='adminReport'||!actor?.admin)return;\n const ticket=++adminReportTicket,owner=actor.id,month=period;\n adminReportResult=null;\n $('adminReportPrint').disabled=true;\n $('adminReportOutput').innerHTML='<div class=\"card\">Đang tải báo cáo…</div>';\n try{\n  const data=await request('/api/report?scope=admin&from='+encodeURIComponent(month)+'&to='+encodeURIComponent(month));\n  if(ticket!==adminReportTicket||view!=='adminReport'||!actor?.admin||actor.id!==owner||period!==month)return;\n  adminReportResult=data;\n  renderAdminReport();\n }catch(e){\n  if(ticket===adminReportTicket&&view==='adminReport'&&actor?.id===owner)$('adminReportOutput').innerHTML='<div class=\"card form-error\">'+E(e.message)+'</div>';\n }\n}\nfunction changeAdminReportCampus(value){\n adminReportCampus=value;\n renderAdminReport();\n}\nfunction adminMonthlyRows(){\n return (adminReportResult?.rows||[]).filter(p=>adminReportCampus==='all'||String(p.campus)===adminReportCampus).sort((a,b)=>a.campus-b.campus||a.name.localeCompare(b.name,'vi'));\n}\nfunction adminMonthlyStats(rows,month){\n const finalResults=rows.map(p=>p.months.find(m=>m.month===month)?.results?.principal);\n const counts=levels.map(level=>finalResults.filter(result=>result===level).length);\n const done=counts.reduce((a,b)=>a+b,0);\n return {total:rows.length,done,counts,pending:rows.length-done};\n}\nfunction adminMonthlySummary(rows,month){\n const summaryRow=(name,members,total=false)=>{\n  const s=adminMonthlyStats(members,month);\n  const values=[name,s.total,s.done,...s.counts,s.pending,s.total?(s.done*100/s.total).toFixed(1)+'%':'—'];\n  return '<tr'+(total?' class=\"pdf-total\"':'')+'>'+values.map(v=>'<td>'+E(v)+'</td>').join('')+'</tr>';\n };\n const units=campuses.map((name,i)=>({name,i})).filter(c=>adminReportCampus==='all'||String(c.i)===adminReportCampus);\n return '<table class=\"table report-table admin-report-summary\"><thead><tr>'+['Đơn vị','Số người','Đã xếp loại','HTXSNV','HTTNV','HTNV','KHTNV','Chưa có kết quả','Tỷ lệ hoàn tất'].map(h=>'<th scope=\"col\">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+\n  units.map(c=>summaryRow(c.name,rows.filter(p=>p.campus===c.i))).join('')+summaryRow('TỔNG CỘNG',rows,true)+'</tbody></table>'+\n  '<p class=\"sub\">HTXSNV: Hoàn thành xuất sắc nhiệm vụ · HTTNV: Hoàn thành tốt nhiệm vụ · HTNV: Hoàn thành nhiệm vụ · KHTNV: Không hoàn thành nhiệm vụ.</p>';\n}\nfunction adminMonthlyDetail(rows,month){\n const headings=['STT','Họ và tên','Chức vụ','Phân hiệu / điểm trường',...reportExcelHead.slice(1)];\n return '<table class=\"table report-table admin-report-detail\"><thead><tr>'+headings.map(h=>'<th scope=\"col\">'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+\n  rows.map((p,i)=>{\n   const cells=[i+1,p.name,roles[p.role]||p.role,campuses[p.campus],...reportExcelRow(p,month).slice(1)];\n   return '<tr>'+cells.map(v=>'<td>'+E(v)+'</td>').join('')+'</tr>';\n  }).join('')+(!rows.length?'<tr><td colspan=\"8\">Không có nhân sự trong phạm vi này.</td></tr>':'')+'</tbody></table>';\n}\nfunction renderAdminReport(){\n if(!adminReportResult||!actor?.admin)return;\n const rows=adminMonthlyRows(),month=adminReportResult.months[0],s=adminMonthlyStats(rows,month);\n $('adminReportOutput').innerHTML='<div class=\"metrics\">'+metric('Số người',s.total,'Trong phạm vi báo cáo','♙')+metric('Đã xếp loại',s.done,'Kết quả cuối của Hiệu trưởng','✓')+metric('Chưa có kết quả',s.pending,'Chưa có xếp loại cuối','◷')+metric('Tỷ lệ hoàn tất',s.total?(s.done*100/s.total).toFixed(1)+'%':'—','Theo số người','▤')+'</div>'+\n  '<div class=\"card\"><h2>Tổng hợp số lượng xếp loại</h2><div class=\"table-wrap\">'+adminMonthlySummary(rows,month)+'</div></div>'+\n  '<div class=\"card\"><h2>Danh sách đánh giá từng cá nhân ('+rows.length+')</h2><div class=\"table-wrap\">'+adminMonthlyDetail(rows,month)+'</div></div>';\n $('adminReportPrint').disabled=false;\n}\nfunction printAdminReport(){\n if(!actor?.admin||view!=='adminReport'||!adminReportResult||adminReportResult.months[0]!==period)return;\n const rows=adminMonthlyRows(),month=adminReportResult.months[0],scope=adminReportCampus==='all'?'Toàn trường':campuses[Number(adminReportCampus)];\n const header='<header class=\"pdf-header\"><div>UBND XÃ CAO DƯƠNG<br><b>TRƯỜNG THCS CAO DƯƠNG</b><div class=\"pdf-rule\"></div></div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b><div class=\"pdf-rule\"></div></div></header>';\n $('printRoot').innerHTML='<article class=\"pdf-page report-print admin-month-print\">'+header+\n  '<h1>BÁO CÁO KẾT QUẢ ĐÁNH GIÁ VIÊN CHỨC</h1><p class=\"pdf-period\">'+E(reportMonthTitle(month))+'</p><p><b>Phạm vi: '+E(scope)+'</b></p>'+\n  '<h3>I. Tổng hợp số lượng xếp loại</h3>'+adminMonthlySummary(rows,month)+\n  '<h3>II. Danh sách kết quả đánh giá từng cá nhân</h3>'+adminMonthlyDetail(rows,month)+\n  '<p>Ngày lập báo cáo: '+E(new Intl.DateTimeFormat('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'}).format(new Date()))+'</p>'+\n  '<div class=\"pdf-signatures\" style=\"--sign-count:2\"><div><b>NGƯỜI LẬP BÁO CÁO</b><div class=\"pdf-sign-space\"></div>'+E(actor.name)+'</div><div><b>HIỆU TRƯỞNG</b><div class=\"pdf-sign-space\"></div></div></div></article>';\n const old=document.title;\n document.title='Bao_cao_DGVC_'+month+'_'+(adminReportCampus==='all'?'Toan_truong':scope.replaceAll(' ','_'));\n document.body.classList.add('report-printing');\n try{window.print()}finally{document.body.classList.remove('report-printing');document.title=old;$('printRoot').innerHTML=''}\n}\nconst reportLabel={team:'Tổ trưởng / Tổ phó',vp:'Phó hiệu trưởng',principal:'Hiệu trưởng'};\nconst reportShort={'Hoàn thành xuất sắc nhiệm vụ':'HT xuất sắc','Hoàn thành tốt nhiệm vụ':'HT tốt','Hoàn thành nhiệm vụ':'HT nhiệm vụ','Không hoàn thành nhiệm vụ':'Không HT'};\nfunction reportScopeName(){return ['TT','TP'].includes(actor.role)?actor.team:actor.role==='PHT'?campuses[actor.campus]:actor.role==='HT'?'Toàn trường':'Cá nhân'}\nfunction reportPage(){\n if(reportOwner!==actor.id){reportOwner=actor.id;reportMode='month';reportStart=period;reportEnd=period;reportResult=null}\n if(reportMode==='month'){reportStart=period;reportEnd=period}\n if(reportMode==='range'&&!reportStart){reportStart=period.slice(0,4)+'-09';reportEnd=period}\n return heading('Báo cáo','Báo cáo kết quả đánh giá','Phạm vi: '+E(reportScopeName())+' · '+E(reportMode==='range'?'Kết quả cuối của Hiệu trưởng':reportLabel[reportStage(actor)]))+\n '<div class=\"card\"><div class=\"report-controls\"><div class=\"field\"><label for=\"reportMode\">Loại báo cáo</label><select id=\"reportMode\" onchange=\"changeReportMode(this.value)\"><option value=\"month\" '+(reportMode==='month'?'selected':'')+'>Báo cáo tháng đang chọn</option><option value=\"range\" '+(reportMode==='range'?'selected':'')+'>Tổng hợp nhiều tháng</option></select></div><div class=\"field\"><label for=\"reportFrom\">Từ tháng</label><input type=\"month\" id=\"reportFrom\" value=\"'+E(reportStart)+'\" '+(reportMode==='month'?'disabled':'')+'></div><div class=\"field\"><label for=\"reportTo\">Đến tháng</label><input type=\"month\" id=\"reportTo\" value=\"'+E(reportEnd)+'\" '+(reportMode==='month'?'disabled':'')+'></div><button class=\"button\" onclick=\"refreshReport(true)\">Xem báo cáo</button></div><p class=\"sub\">Chọn tối đa 12 tháng liên tiếp. Danh sách lấy theo nhân sự và phân quyền hiện tại, kể cả tài khoản tạm khóa. Bảng chi tiết gồm họ tên và xếp loại từng cấp. Hồ sơ lịch sử: “từ điểm gốc” là kết quả tính theo ngưỡng của hệ thống cũ; “Thiếu dữ liệu nguồn” là chưa có căn cứ xác định kết quả.</p></div><div id=\"reportOutput\" aria-live=\"polite\"><div class=\"card\">Đang tải báo cáo…</div></div>';\n}\nfunction changeReportMode(mode){reportMode=mode;if(mode==='range'){const y=Number(period.slice(0,4)),m=Number(period.slice(5));reportStart=(m>=9?y:y-1)+'-09';reportEnd=period}else reportStart=reportEnd=period;render()}\nasync function refreshReport(readInputs=false){\n if(view!=='summary'||!actor||!$('reportOutput'))return;\n if(readInputs&&reportMode==='range'){reportStart=$('reportFrom').value;reportEnd=$('reportTo').value}\n const months=reportMonths(reportStart,reportEnd),ticket=++reportTicket,owner=actor.id;\n reportResult=null;\n if(!months.length){$('reportOutput').innerHTML='<div class=\"card form-error\">Vui lòng chọn khoảng tháng hợp lệ, tối đa 12 tháng.</div>';return}\n $('reportOutput').innerHTML='<div class=\"card\">Đang tải báo cáo…</div>';\n try{let data=await fetchReportData(months);if(ticket!==reportTicket||view!=='summary'||actor?.id!==owner||!$('reportOutput'))return;reportResult=data;reportKey=months[0]+'_'+months.at(-1);renderReport()}\n catch(e){if(ticket===reportTicket&&view==='summary'&&$('reportOutput'))$('reportOutput').innerHTML='<div class=\"card form-error\">'+E(e.message||'Không thể tải báo cáo.')+'</div>'}\n}\nfunction reportRows(source=reportResult){const q=($('reportSearch')?.value||'').trim().toLowerCase(),c=$('reportCampus')?.value||'all',t=$('reportTeam')?.value||'all';return (source?.rows||[]).filter(p=>(!q||(p.name+' '+p.team).toLowerCase().includes(q))&&(c==='all'||String(p.campus)===c)&&(t==='all'||p.team===t))}\nfunction reportRecords(rows){return rows.flatMap(p=>p.months)}\nfunction reportStats(rows){const records=reportRecords(rows),done=records.filter(x=>reportMode==='range'?!!finalRatingShort[x.results?.principal]:!!x.level),counts=levels.map(l=>done.filter(x=>(reportMode==='range'?x.results?.principal:x.level)===l).length);return {total:records.length,done:done.length,counts,waiting:reportMode==='range'?records.filter(x=>!finalRatingShort[x.results?.principal]&&x.status==='Chờ đánh giá').length:records.filter(x=>x.status==='Chờ đánh giá').length,missing:reportMode==='range'?records.length-done.length-records.filter(x=>!finalRatingShort[x.results?.principal]&&x.status==='Chờ đánh giá').length:records.filter(x=>['Chưa có phiếu','Chưa trình','Đã trả lại','Chưa đến cấp','Đã duyệt; thiếu dữ liệu cấp'].includes(x.status)).length}}\nfunction reportAvg(p){const scores=p.months.filter(x=>x.level&&Number.isFinite(x.score)).map(x=>x.score);return scores.length?(scores.reduce((a,b)=>a+b,0)/scores.length).toFixed(2):'—'}\nfunction reportCell(x){return x.level?'<strong>'+E(x.score??'—')+'</strong><small>'+E(reportShort[x.level]||x.level)+'</small>':'<span class=\"sub\">'+E(x.status)+'</span>'}\nfunction reportTable(rows,months){return months.map(m=>'<section class=\"report-month-block\"><h3>'+E(reportMonthTitle(m))+'</h3><table class=\"table report-table report-five\"><thead><tr>'+reportExcelHead.map(h=>'<th>'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(p=>'<tr>'+reportExcelRow(p,m).map((v,i)=>'<td>'+(i===0?'<strong>'+E(v)+'</strong>':E(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table></section>').join('')}\nfunction reportFinalTable(rows,months){return '<table class=\"table report-table report-final\"><thead><tr>'+reportFinalHead(months).map(h=>'<th>'+E(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(p=>'<tr>'+reportFinalRow(p,months).map((v,i)=>'<td>'+(i===0?'<strong>'+E(v)+'</strong>':E(v))+'</td>').join('')+'</tr>').join('')+'</tbody></table><p class=\"sub\">HTXSNV: Hoàn thành xuất sắc nhiệm vụ · HTTNV: Hoàn thành tốt nhiệm vụ · HTNV: Hoàn thành nhiệm vụ · KHTNV: Không hoàn thành nhiệm vụ · —: Chưa có kết quả cuối của HT.</p>'}\nfunction reportBreakdown(rows){const s=reportStats(rows),groupKey=['TT','TP'].includes(actor.role)?'campus':actor.role==='PHT'?'team':'campus';const groups=new Map();for(const p of rows){const k=groupKey==='campus'?campuses[p.campus]:p.team;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(p)}const tr=(name,ps)=>{const x=reportStats(ps);return '<tr><td>'+E(name)+'</td><td>'+ps.length+'</td><td>'+x.total+'</td><td>'+x.done+'</td>'+x.counts.map(n=>'<td>'+n+'</td>').join('')+'<td>'+(x.total?(x.done*100/x.total).toFixed(1):'0')+'%</td></tr>'};return '<table class=\"table report-table\"><thead><tr><th>Đơn vị</th><th>Nhân sự</th><th>Phiếu cần đánh giá</th><th>Đã đánh giá</th><th>Xuất sắc</th><th>Tốt</th><th>Hoàn thành</th><th>Không HT</th><th>Tỷ lệ</th></tr></thead><tbody>'+[...groups].map(([name,ps])=>tr(name,ps)).join('')+tr('TỔNG CỘNG',rows)+'</tbody></table>'}\nfunction renderReport(){const d=reportResult;if(!d)return;const teams=[...new Set(d.rows.map(p=>p.team))].sort((a,b)=>a.localeCompare(b,'vi'));$('reportOutput').innerHTML='<div class=\"card\"><div class=\"filters\"><input type=\"search\" id=\"reportSearch\" placeholder=\"Tìm họ tên\" oninput=\"renderReportTables()\"><select id=\"reportCampus\" onchange=\"renderReportTables()\"><option value=\"all\">Tất cả phân hiệu</option>'+[...new Set(d.rows.map(p=>p.campus))].map(c=>'<option value=\"'+c+'\">'+E(campuses[c])+'</option>').join('')+'</select><select id=\"reportTeam\" onchange=\"renderReportTables()\"><option value=\"all\">Tất cả tổ</option>'+teams.map(t=>'<option value=\"'+E(t)+'\">'+E(t)+'</option>').join('')+'</select><button class=\"button secondary\" onclick=\"downloadReport()\">Tải Excel 2 bảng</button><button class=\"button secondary\" onclick=\"printReport()\">In / lưu PDF</button></div></div><div id=\"reportTables\"></div>';renderReportTables()}\nfunction renderReportTables(){if(!reportResult)return;const rows=reportRows(),s=reportStats(rows);$('reportTables').innerHTML='<div class=\"metrics\">'+metric('Nhân sự',rows.length,'Theo danh sách hiện tại','♙')+metric('Đã đánh giá',s.done+'/'+s.total,'Phiếu-tháng theo báo cáo','✓')+metric('Chờ đánh giá',s.waiting,'Phiếu đã đến cấp này','◷')+metric('Chưa hoàn tất',s.missing,'Chưa trình / trả lại / chưa đến cấp','▤')+'</div><div class=\"card\"><h2>Tổng hợp xếp loại</h2><div class=\"table-wrap\">'+reportBreakdown(rows)+'</div><p class=\"sub\">Số lượng xếp loại tính theo phiếu-tháng, không phải số cá nhân duy nhất. Không dùng điểm trung bình để tự động xếp loại cuối năm.</p></div><div class=\"card\"><h2>Danh sách chi tiết từng cá nhân ('+rows.length+')</h2><div class=\"table-wrap\">'+(reportMode==='range'&&!reportResult.months.some(m=>reportHasData(rows,m))?'<p>Chưa có kết quả đánh giá trong khoảng tháng đã chọn.</p>':(reportMode==='range'?reportFinalTable(rows,reportResult.months.filter(m=>reportHasData(rows,m))):reportTable(rows,reportResult.months)))+'</div></div>'}\nasync function downloadReport(){if(!reportResult)return;const owner=actor.id,month=period,source=reportResult,fromYear=Number(month.slice(0,4)),start=(Number(month.slice(5))>=9?fromYear:fromYear-1)+'-09';let months=reportMode==='range'?source.months:reportMonths(start,month);const filters={q:($('reportSearch')?.value||'').trim().toLowerCase(),c:$('reportCampus')?.value||'all',t:$('reportTeam')?.value||'all'},filter=d=>d.rows.filter(p=>(!filters.q||(p.name+' '+p.team).toLowerCase().includes(filters.q))&&(filters.c==='all'||String(p.campus)===filters.c)&&(filters.t==='all'||p.team===filters.t));try{const combined=source.months.join()===months.join()?source:await fetchReportData(months);const monthly=combined.months.includes(month)?combined:await fetchReportData([month]);if(actor?.id!==owner||view!=='summary')return;const sheets=reportExcelSheets(month,filter(monthly),months,filter(combined),reportScopeName()),bytes=reportXlsx(sheets);const url=URL.createObjectURL(new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));const a=document.createElement('a');a.href=url;a.download='Bao_cao_DGVC_'+month+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}catch(e){notify('Không thể xuất Excel: '+e.message)}}\nfunction printReport(){if(!reportResult)return;const rows=reportRows(),allMonths=reportResult.months,months=reportMode==='range'?allMonths.filter(m=>reportHasData(rows,m)):allMonths;const range=allMonths[0]+(allMonths.length>1?' đến '+allMonths.at(-1):'');const header='<header class=\"pdf-header\"><div>UBND XÃ CAO DƯƠNG<br>TRƯỜNG THCS CAO DƯƠNG</div><div><b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b><br><b>Độc lập - Tự do - Hạnh phúc</b></div></header>';$('printRoot').innerHTML='<article class=\"pdf-page report-print\">'+header+'<h1>'+ (reportMode==='range'?'BẢNG TỔNG HỢP CÁC THÁNG ĐÃ ĐÁNH GIÁ':'BÁO CÁO KẾT QUẢ ĐÁNH GIÁ VIÊN CHỨC')+'</h1><p class=\"pdf-period\">'+E(range)+'</p><p>Phạm vi: '+E(reportScopeName())+'</p>'+(months.length?(reportMode==='range'?reportFinalTable(rows,months):reportTable(rows,months)):'<p>Chưa có kết quả đánh giá trong khoảng tháng đã chọn.</p>')+'<p>Người lập báo cáo: '+E(actor.name)+'</p></article>';const old=document.title;document.title='Bao_cao_DGVC_'+reportKey;document.body.classList.add('report-printing');try{window.print()}finally{document.body.classList.remove('report-printing');document.title=old}}\n","reportxlsx":"/* Minimal uncompressed Open XML workbook. All cells are inline text, never formulas. */\nconst reportExcelHead=['Họ và tên','Kết quả tự đánh giá','Kết quả tổ đánh giá','Kết quả PHT đánh giá','Kết quả Hiệu trưởng đánh giá'];\nfunction reportExcelRow(p,m){const r=p.months.find(x=>x.month===m)?.results||{};return [p.name,r.self||'Chưa có phiếu',r.team||'Chưa đánh giá',r.vp||'Chưa đánh giá',r.principal||'Chưa đánh giá']}\nfunction reportMonthTitle(m){return 'THÁNG '+Number(m.slice(5))+' NĂM '+m.slice(0,4)}\nfunction reportHasData(rows,m){return rows.some(p=>{const x=p.months.find(z=>z.month===m);return x&&Object.values(x.results||{}).some(v=>v&&v.startsWith('Hoàn thành')||v==='Không hoàn thành nhiệm vụ')})}\nconst finalRatingShort={'Hoàn thành xuất sắc nhiệm vụ':'HTXSNV','Hoàn thành tốt nhiệm vụ':'HTTNV','Hoàn thành nhiệm vụ':'HTNV','Không hoàn thành nhiệm vụ':'KHTNV'};\nconst reportRoleNames={GV:'Giáo viên',GVCN:'Giáo viên chủ nhiệm',NV:'Nhân viên',TT:'Tổ trưởng',TP:'Tổ phó',PHT:'Phó hiệu trưởng',HT:'Hiệu trưởng'};\nfunction reportFinalHead(months){return ['Họ và tên','Chức vụ',...months.map(m=>'Tháng '+m.slice(5)+'/'+m.slice(0,4))]}\nfunction reportFinalRow(p,months){return [p.name,reportRoleNames[p.role]||p.role,...months.map(m=>finalRatingShort[p.months.find(x=>x.month===m)?.results?.principal]||'—')]}\nfunction reportExcelSheets(month,monthly,months,all,scope){\n const one=[{title:'BẢNG TỔNG HỢP KẾT QUẢ '+reportMonthTitle(month)},{title:'Phạm vi: '+scope},{header:true,cells:reportExcelHead},...monthly.map(p=>({cells:reportExcelRow(p,month)}))];\n const multi=[{title:'BẢNG TỔNG HỢP CÁC THÁNG ĐÃ ĐÁNH GIÁ'},{title:'Phạm vi: '+scope}];\n const ms=months.filter(m=>reportHasData(all,m));\n if(!ms.length)multi.push({title:'Chưa có kết quả đánh giá trong khoảng tháng đã chọn.'});\n if(ms.length)multi.push({header:true,cells:reportFinalHead(ms)},...all.map(p=>({cells:reportFinalRow(p,ms)})));\n return [{name:'Tháng '+month.slice(5)+'-'+month.slice(0,4),rows:one},{name:'Tổng hợp các tháng',rows:multi}];\n}\nfunction reportXml(s){return String(s??'').replace(/[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('\"','&quot;').replaceAll(\"'\",\"&apos;\")}\nfunction reportSheetXml(rows,columnWidths){\n const count=Math.max(2,...rows.map(r=>r.cells?.length||1)),last=String.fromCharCode(64+count),isMulti=rows.some(r=>r.header&&r.cells?.[1]==='Chức vụ');const merges=[];const body=rows.map((r,i)=>{const n=i+1;let cells=r.cells||[r.title];if(r.title!==undefined)merges.push('A'+n+':'+last+n);return '<row r=\"'+n+'\" ht=\"'+(r.title!==undefined?26:r.header?34:32)+'\" customHeight=\"1\">'+cells.map((c,j)=>'<c r=\"'+String.fromCharCode(65+j)+n+'\" t=\"inlineStr\" s=\"'+(r.title!==undefined?2:r.header?1:3)+'\"><is><t xml:space=\"preserve\">'+reportXml(c)+'</t></is></c>').join('')+'</row>'}).join('');\n const columns=columnWidths\n  ? columnWidths.map((width,i)=>'<col min=\"'+(i+1)+'\" max=\"'+(i+1)+'\" width=\"'+width+'\" customWidth=\"1\"/>').join('')\n  : '<col min=\"1\" max=\"2\" width=\"31\" customWidth=\"1\"/>'+(count>2?'<col min=\"3\" max=\"'+count+'\" width=\"'+(isMulti?15:31)+'\" customWidth=\"1\"/>':'');\n return '<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?><worksheet xmlns=\"http://schemas.openxmlformats.org/spreadsheetml/2006/main\"><sheetViews><sheetView workbookViewId=\"0\"/></sheetViews><cols>'+columns+'</cols><sheetData>'+body+'</sheetData>'+(merges.length?'<mergeCells count=\"'+merges.length+'\">'+merges.map(ref=>'<mergeCell ref=\"'+ref+'\"/>').join('')+'</mergeCells>':'')+'<pageMargins left=\"0.3\" right=\"0.3\" top=\"0.4\" bottom=\"0.4\" header=\"0.2\" footer=\"0.2\"/><pageSetup orientation=\"landscape\" paperSize=\"9\" fitToWidth=\"1\" fitToHeight=\"0\"/></worksheet>';\n}\nfunction reportXlsx(sheets){\n const xmlHead='<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>',ns='http://schemas.openxmlformats.org/spreadsheetml/2006/main',rel='http://schemas.openxmlformats.org/officeDocument/2006/relationships',pkg='http://schemas.openxmlformats.org/package/2006/relationships';\n const files={\n '[Content_Types].xml':xmlHead+'<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\"><Default Extension=\"rels\" ContentType=\"application/vnd.openxmlformats-package.relationships+xml\"/><Default Extension=\"xml\" ContentType=\"application/xml\"/><Override PartName=\"/xl/workbook.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml\"/><Override PartName=\"/xl/styles.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml\"/>'+sheets.map((_,i)=>'<Override PartName=\"/xl/worksheets/sheet'+(i+1)+'.xml\" ContentType=\"application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml\"/>').join('')+'</Types>',\n '_rels/.rels':xmlHead+'<Relationships xmlns=\"'+pkg+'\"><Relationship Id=\"rId1\" Type=\"'+rel+'/officeDocument\" Target=\"xl/workbook.xml\"/></Relationships>',\n 'xl/workbook.xml':xmlHead+'<workbook xmlns=\"'+ns+'\" xmlns:r=\"'+rel+'\"><sheets>'+sheets.map((s,i)=>'<sheet name=\"'+reportXml(s.name)+'\" sheetId=\"'+(i+1)+'\" r:id=\"rId'+(i+1)+'\"/>').join('')+'</sheets></workbook>',\n 'xl/_rels/workbook.xml.rels':xmlHead+'<Relationships xmlns=\"'+pkg+'\">'+sheets.map((_,i)=>'<Relationship Id=\"rId'+(i+1)+'\" Type=\"'+rel+'/worksheet\" Target=\"worksheets/sheet'+(i+1)+'.xml\"/>').join('')+'<Relationship Id=\"rId'+(sheets.length+1)+'\" Type=\"'+rel+'/styles\" Target=\"styles.xml\"/></Relationships>',\n 'xl/styles.xml':xmlHead+'<styleSheet xmlns=\"'+ns+'\"><fonts count=\"3\"><font><sz val=\"11\"/><name val=\"Arial\"/></font><font><b/><sz val=\"11\"/><name val=\"Arial\"/><color rgb=\"FFFFFFFF\"/></font><font><b/><sz val=\"13\"/><name val=\"Arial\"/></font></fonts><fills count=\"3\"><fill><patternFill patternType=\"none\"/></fill><fill><patternFill patternType=\"gray125\"/></fill><fill><patternFill patternType=\"solid\"><fgColor rgb=\"FF176E79\"/><bgColor indexed=\"64\"/></patternFill></fill></fills><borders count=\"2\"><border/><border><left style=\"thin\"/><right style=\"thin\"/><top style=\"thin\"/><bottom style=\"thin\"/></border></borders><cellStyleXfs count=\"1\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\"/></cellStyleXfs><cellXfs count=\"4\"><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"0\" xfId=\"0\"/><xf numFmtId=\"0\" fontId=\"1\" fillId=\"2\" borderId=\"1\" xfId=\"0\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"0\" fontId=\"2\" fillId=\"0\" borderId=\"0\" xfId=\"0\" applyAlignment=\"1\"><alignment horizontal=\"center\" vertical=\"center\" wrapText=\"1\"/></xf><xf numFmtId=\"0\" fontId=\"0\" fillId=\"0\" borderId=\"1\" xfId=\"0\" applyAlignment=\"1\"><alignment vertical=\"center\" wrapText=\"1\"/></xf></cellXfs><cellStyles count=\"1\"><cellStyle name=\"Normal\" xfId=\"0\" builtinId=\"0\"/></cellStyles></styleSheet>'\n };\n sheets.forEach((s,i)=>files['xl/worksheets/sheet'+(i+1)+'.xml']=reportSheetXml(s.rows,s.columnWidths));\n const enc=new TextEncoder(),chunks=[],central=[];let offset=0,cs=0;\n const crc=data=>{let c=0xffffffff;for(const b of data){c^=b;for(let j=0;j<8;j++)c=(c>>>1)^(c&1?0xedb88320:0)}return (c^0xffffffff)>>>0};\n const bytes=(n,fn)=>{const b=new Uint8Array(n);fn(new DataView(b.buffer));return b};\n for(const [name,content] of Object.entries(files)){const n=enc.encode(name),d=enc.encode(content),check=crc(d);\n  const h=bytes(30,v=>{v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint32(14,check,true);v.setUint32(18,d.length,true);v.setUint32(22,d.length,true);v.setUint16(26,n.length,true)});\n  const c=bytes(46,v=>{v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint32(16,check,true);v.setUint32(20,d.length,true);v.setUint32(24,d.length,true);v.setUint16(28,n.length,true);v.setUint32(42,offset,true)});\n  chunks.push(h,n,d);central.push(c,n);offset+=h.length+n.length+d.length;cs+=c.length+n.length;\n }\n const end=bytes(22,v=>{v.setUint32(0,0x06054b50,true);v.setUint16(8,Object.keys(files).length,true);v.setUint16(10,Object.keys(files).length,true);v.setUint32(12,cs,true);v.setUint32(16,offset,true)});\n const all=[...chunks,...central,end],out=new Uint8Array(offset+cs+22);let pos=0;for(const a of all){out.set(a,pos);pos+=a.length}return out;\n}\n"};
const levels=['Hoàn thành xuất sắc nhiệm vụ','Hoàn thành tốt nhiệm vụ','Hoàn thành nhiệm vụ','Không hoàn thành nhiệm vụ'];
const roleCodes=['GV','GVCN','NV','TT','TP','PHT','HT','ADMIN'];
const member=p=>['GV','GVCN','NV'].includes(p.role), leader=p=>['TT','TP'].includes(p.role);
const route=p=>member(p)?['team','vp','principal']:leader(p)?['vp','principal']:p.role==='PHT'?['principal']:[];
const criteriaKey=p=>p.role==='TT'?(p.team==='Văn phòng'?'TO_TRUONG_VP':'TO_TRUONG'):p.role==='TP'?(p.team==='Văn phòng'?'TO_PHO_VP':'TO_PHO'):({GV:'GIAO_VIEN',GVCN:'GVCN',NV:'NHAN_VIEN',PHT:'PHT'})[p.role];
const criteriaFor=p=>[...criterionGroups.TAT_CA,...(criterionGroups[criteriaKey(p)]||[])];
const sum=a=>a.reduce((x,y)=>x+y,0);
const cleanEmail=s=>String(s||'').trim().toLowerCase();
const validEmail=s=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s)&&s.length<=254;
const now=()=>new Date().toISOString();
const displayTime=()=>new Date().toLocaleString('vi-VN',{timeZone:'Asia/Ho_Chi_Minh'});
const publicStaff=p=>({id:p.id,name:p.name,role:p.role,team:p.team,campus:p.campus,active:!!p.active});
const asJSON=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
class HttpError extends Error{constructor(status,message){super(message);this.status=status}}
const requireCheck=(b,status,msg)=>{if(!b)throw new HttpError(status,msg)};
function canReview(a,p,f){
 return a.id!==p.id&&a.active&&p.active&&(
  f.status==='team'&&leader(a)&&member(p)&&a.team===p.team||
  f.status==='vp'&&a.role==='PHT'&&a.campus===p.campus&&(member(p)||leader(p))||
  f.status==='principal'&&a.role==='HT'&&route(p).length>0);
}
function inScope(a,p){return a.id===p.id||a.role==='HT'&&p.role!=='ADMIN'||a.role==='PHT'&&a.campus===p.campus&&p.role!=='HT'&&p.role!=='PHT'&&p.role!=='ADMIN'||leader(a)&&member(p)&&a.team===p.team}
function canRead(a,p,f){
 if(a.id===p.id||a.role==='HT'&&p.role!=='ADMIN')return true;
 if(!inScope(a,p))return false;
 if(leader(a))return f.status!=='draft';
 if(a.role==='PHT')return ['vp','principal','done'].includes(f.status)||f.status==='return'&&f.history.some(h=>h.by===a.id);
 return false;
}
function periodValue(s){requireCheck(typeof s==='string'&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(s),400,'Kỳ đánh giá không hợp lệ.');return s}
function validateText(s,label,required=false){requireCheck(typeof s==='string'&&s.length<=20000&&(!required||s.trim().length>0),400,'Vui lòng kiểm tra '+label+'.');return s.trim()}
function validScores(scores,criteria){requireCheck(Array.isArray(scores)&&scores.length===criteria.length&&scores.every((n,i)=>Number.isInteger(n)&&n>=0&&n<=criteria[i][1]),400,'Điểm từng tiêu chí phải là số nguyên trong giới hạn.');return scores}
function validLevel(s){requireCheck(levels.includes(s),400,'Xếp loại không hợp lệ.');return s}
async function ensureSeed(env){
 const db=env.DB;
 if(await db.prepare("SELECT value FROM settings WHERE key='staff_seeded'").first())return;
 const n=Number(env.ROSTER_PART_COUNT||0);requireCheck(Number.isInteger(n)&&n>0&&n<=80,503,'Chưa cấu hình danh sách nhân sự. Liên hệ quản trị viên.');
 let json='';for(let i=1;i<=n;i++){requireCheck(typeof env['ROSTER_PART_'+i]==='string',503,'Thiếu dữ liệu danh sách nhân sự.');json+=env['ROSTER_PART_'+i]}
 const rows=JSON.parse(json);requireCheck(Array.isArray(rows)&&rows.length<=1000,503,'Danh sách nhân sự không hợp lệ.');
 for(let i=0;i<rows.length;i+=50){
   const statements=rows.slice(i,i+50).map(p=>db.prepare('INSERT OR IGNORE INTO staff(id,email,name,role,team,campus,active,issue) VALUES(?,?,?,?,?,?,?,?)').bind(p.id,p.email,p.name,p.role,p.team,p.campus,p.active,p.issue||''));
   if(statements.length)await db.batch(statements);
 }
 await db.prepare("INSERT OR IGNORE INTO settings(key,value) VALUES('staff_seeded','1')").run();
}
async function getHostedActor(request,env){
 const uid=request.headers.get('oai-authenticated-user-id'),email=cleanEmail(request.headers.get('oai-authenticated-user-email'));
 requireCheck(uid&&email,401,'Vui lòng đăng nhập bằng email và mật khẩu đã đăng ký tại nhà trường.');
 await ensureSeed(env);
 const owner=cleanEmail(env.ADMIN_EMAIL)===email;
 let row=await env.DB.prepare('SELECT * FROM staff WHERE identity_id=?').bind(uid).first();
 if(row&&row.email!==email)throw new HttpError(403,'Email tài khoản đã thay đổi. Liên hệ quản trị viên.');
 if(!row){
   row=await env.DB.prepare('SELECT * FROM staff WHERE email=?').bind(email).first();
   if(row&&row.active&&(!row.identity_id||row.identity_id===uid)){
     await env.DB.prepare('UPDATE staff SET identity_id=? WHERE id=? AND identity_id IS NULL').bind(uid,row.id).run();
     row=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(row.id).first();
   }
 }
 if(row&&row.active&&row.identity_id===uid&&row.role!=='ADMIN')return {...row,admin:owner};
 if(owner)return {id:'site-owner',name:'Quản trị viên hệ thống',email,role:'ADMIN',team:'Quản trị hệ thống',campus:0,active:1,admin:true};
 throw new HttpError(403,'Tài khoản chưa được cấp quyền hoặc email cần xác minh. Liên hệ quản trị viên nhà trường.');
}
const authCookie='__Host-dgvc';
const encoder=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
const randomHex=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)));
const timeSec=()=>Math.floor(Date.now()/1000);
function passwordOK(s){return typeof s==='string'&&s.length>=8&&s.length<=128&&encoder.encode(s).length<=512}
function passwordInput(s){return typeof s==='string'&&s.length>0&&s.length<=128&&encoder.encode(s).length<=512}
function secureEqual(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let v=0;for(let i=0;i<a.length;i++)v|=a.charCodeAt(i)^b.charCodeAt(i);return v===0}
async function passwordHash(env,password,salt){
 requireCheck(typeof env.PASSWORD_PEPPER==='string'&&env.PASSWORD_PEPPER.length>=64,503,'Chức năng mật khẩu chưa được cấu hình.');
 const pepper=await crypto.subtle.importKey('raw',encoder.encode(env.PASSWORD_PEPPER),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 let material=await crypto.subtle.sign('HMAC',pepper,encoder.encode(password));
 // Worker PBKDF2 has a per-call iteration limit; use three domain-separated 100k SHA-512 rounds.
 for(let i=0;i<3;i++){const key=await crypto.subtle.importKey('raw',material,'PBKDF2',false,['deriveBits']);material=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-512',salt:encoder.encode('DGVC-v1:'+salt+':'+i),iterations:100000},key,256)}
 return hex(material);
}
function cookieToken(request){const v=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(authCookie+'='))?.slice(authCookie.length+1);return /^[a-f0-9]{64}$/.test(v||'')?v:null}
function cookieResponse(data,token='',maxAge=0){const r=asJSON(data);r.headers.append('Set-Cookie',authCookie+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+maxAge);return r}
async function staffByEmail(env,email){const row=await env.DB.prepare('SELECT * FROM staff WHERE email=? AND active=1 AND role<>?').bind(email,'ADMIN').first();if(row)return {...row,admin:email===cleanEmail(env.ADMIN_EMAIL)};if(email&&email===cleanEmail(env.ADMIN_EMAIL))return {id:'site-owner',name:'Quản trị viên hệ thống',email,role:'ADMIN',team:'Quản trị hệ thống',campus:0,active:1,admin:true};return null}
async function credentials(env,id){return env.DB.prepare('SELECT * FROM password_accounts WHERE staff_id=?').bind(id).first()}
async function writePassword(env,a,password,mustChange,oldGeneration=null){
 const salt=randomHex(16),hash=await passwordHash(env,password,salt),generation=randomHex(16),t=timeSec();
 const db=env.DB;
 let result;
 if(oldGeneration===null){result=await db.prepare('INSERT OR IGNORE INTO password_accounts(staff_id,email,salt,hash,generation,must_change,temp_until,updated_at) VALUES(?,?,?,?,?,?,?,?)').bind(a.id,a.email,salt,hash,generation,mustChange?1:0,mustChange?t+7*86400:0,t).run()}
 else{result=await db.prepare('UPDATE password_accounts SET email=?,salt=?,hash=?,generation=?,must_change=?,temp_until=?,updated_at=? WHERE staff_id=? AND generation=?').bind(a.email,salt,hash,generation,mustChange?1:0,mustChange?t+7*86400:0,t,a.id,oldGeneration).run()}
 requireCheck(result.meta.changes===1,409,'Thông tin mật khẩu vừa thay đổi. Vui lòng tải lại và thử lại.');
 // Existing sessions are logically revoked by credential generation, then cleaned up.
 await db.prepare('DELETE FROM password_sessions WHERE staff_id=? AND generation<>?').bind(a.id,generation).run();
 return {generation,must_change:mustChange?1:0};
}
async function newSession(env,a,c){const token=randomHex(32),lifetime=c.must_change?900:12*3600;await env.DB.prepare('INSERT INTO password_sessions(token_hash,staff_id,generation,expires_at) VALUES(?,?,?,?)').bind(await sha(token),a.id,c.generation,timeSec()+lifetime).run();return cookieResponse({ok:true,mustChange:!!c.must_change},token,lifetime)}
async function sessionActor(request,env){
 const token=cookieToken(request);if(!token)return null;
 const s=await env.DB.prepare('SELECT s.staff_id,s.generation,s.expires_at,c.email,c.must_change,c.temp_until FROM password_sessions s JOIN password_accounts c ON c.staff_id=s.staff_id AND c.generation=s.generation WHERE s.token_hash=? AND s.expires_at>?').bind(await sha(token),timeSec()).first();
 if(!s)return null;
 const a=await staffByEmail(env,s.email);if(!a||a.id!==s.staff_id||(s.must_change&&s.temp_until<timeSec()))return null;
 return {...a,authMode:'password',mustChange:!!s.must_change,generation:s.generation};
}
async function rateLimit(env,key,limit){const bucket=Math.floor(timeSec()/900);const row=await env.DB.prepare('INSERT INTO password_attempts(key,bucket,count) VALUES(?,?,1) ON CONFLICT(key) DO UPDATE SET count=CASE WHEN bucket=excluded.bucket THEN count+1 ELSE 1 END,bucket=excluded.bucket RETURNING count').bind(await sha(key),bucket).first();requireCheck(row&&row.count<=limit,429,'Quá nhiều lần thử. Vui lòng đợi 15 phút rồi thử lại.')}
async function passwordLogin(request,env,b){
 const email=cleanEmail(b.email),password=b.password;requireCheck(validEmail(email)&&passwordInput(password),400,'Vui lòng nhập email và mật khẩu hợp lệ.');
 await ensureSeed(env);
 await rateLimit(env,'ip:'+String(request.headers.get('CF-Connecting-IP')||'unknown'),250);
 await rateLimit(env,'email:'+email,8);
 const a=await staffByEmail(env,email),c=a?await credentials(env,a.id):null;
 const hash=await passwordHash(env,password,c?.salt||'00000000000000000000000000000000');
 requireCheck(c&&c.email===email&&secureEqual(hash,c.hash)&&(!c.must_change||c.temp_until>=timeSec()),401,'Email hoặc mật khẩu không đúng, chưa được cấp hoặc đã hết hạn.');
 return newSession(env,a,c);
}
async function passwordChange(request,env,b){
 const a=await getActor(request,env,true);requireCheck(passwordOK(b.password),400,'Mật khẩu mới phải có từ 8 đến 128 ký tự. Nên sử dụng mật khẩu khó đoán.');
 const old=await credentials(env,a.id);
 await rateLimit(env,'change:'+a.id,8);
 if(old){if(a.authMode==='password'){requireCheck(a.generation===old.generation&&passwordInput(b.currentPassword)&&secureEqual(await passwordHash(env,b.currentPassword,old.salt),old.hash),401,'Mật khẩu hiện tại không đúng.');requireCheck(b.currentPassword!==b.password,400,'Mật khẩu mới phải khác mật khẩu hiện tại.')}else requireCheck(a.admin,403,'Vui lòng đăng nhập bằng mật khẩu đã cấp.')}
 const c=await writePassword(env,a,b.password,false,old?.generation||null);return newSession(env,a,c);
}
function temporaryPassword(){
 const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
 let result='';
 // Avoid modulo bias; keep cryptographically random credentials.
 while(result.length<8){for(const b of crypto.getRandomValues(new Uint8Array(16))){if(b<248){result+=alphabet[b%62];if(result.length===8)break}}}
 return result;
}
async function issuePassword(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được cấp mật khẩu.');
 const row=await env.DB.prepare('SELECT * FROM staff WHERE id=? AND active=1 AND role<>?').bind(String(b.id||''),'ADMIN').first();
 requireCheck(row&&validEmail(row.email),400,'Tài khoản không hoạt động hoặc chưa có email hợp lệ.');
 requireCheck(!await credentials(env,row.id),409,'Tài khoản đã có mật khẩu. Không ghi đè.');
 const temporary=temporaryPassword();
 await writePassword(env,row,temporary,true);
 return {email:row.email,temporaryPassword:temporary,expiresInDays:7};
}
async function resetPassword(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được cấp lại mật khẩu.');
 const row=await env.DB.prepare('SELECT * FROM staff WHERE id=? AND active=1 AND role<>?').bind(String(b.id||''),'ADMIN').first();
 requireCheck(row&&validEmail(row.email),400,'Tài khoản không hoạt động hoặc chưa có email hợp lệ.');
 const old=await credentials(env,row.id),temporary=temporaryPassword();
 await writePassword(env,row,temporary,true,old?.generation||null);
 return {email:row.email,temporaryPassword:temporary,expiresInDays:7};
}
async function getActor(request,env,allowChange=false){
 const session=await sessionActor(request,env);
 if(session){requireCheck(allowChange||!session.mustChange,428,'Vui lòng đổi mật khẩu tạm thời trước khi sử dụng hệ thống.');return session}
 const a=await getHostedActor(request,env);
 const c=await credentials(env,a.id);
 requireCheck(!c||a.admin,401,'Tài khoản này đã có mật khẩu. Vui lòng đăng nhập bằng email và mật khẩu.');
 return {...a,authMode:'chatgpt',mustChange:false};
}
async function requireJSON(request){
 const origin=request.headers.get('Origin');requireCheck(origin===new URL(request.url).origin,403,'Yêu cầu không cùng nguồn.');
 requireCheck((request.headers.get('Content-Type')||'').startsWith('application/json'),415,'Định dạng yêu cầu không hợp lệ.');
 const raw=await request.text();requireCheck(raw.length<=100000,413,'Dữ liệu quá lớn.');try{return JSON.parse(raw)}catch{throw new HttpError(400,'Dữ liệu JSON không hợp lệ.')}
}
async function getForm(db,owner,period){let r=await db.prepare('SELECT * FROM forms WHERE owner=? AND period=?').bind(owner,period).first();if(!r)return null;return {...JSON.parse(r.data),version:r.version}}
function statusWrite(db,f,oldVersion){
 const data={...f};delete data.version;
 return oldVersion===0?db.prepare('INSERT OR IGNORE INTO forms(owner,period,status,version,data,updated_at) VALUES(?,?,?,1,?,?)').bind(f.owner,f.period,f.status,JSON.stringify(data),now()).run():
 db.prepare('UPDATE forms SET status=?,data=?,version=version+1,updated_at=? WHERE owner=? AND period=? AND version=?').bind(f.status,JSON.stringify(data),now(),f.owner,f.period,oldVersion).run()
}
const legacyMarker='legacy_2026_t09_t11_v1';
async function ensureLegacy(env){
 if(!env.LEGACY_PART_COUNT)return;
 const db=env.DB;if(await db.prepare('SELECT value FROM settings WHERE key=?').bind(legacyMarker).first())return;
 const n=Number(env.LEGACY_PART_COUNT),expected=Number(env.LEGACY_EXPECTED);
 requireCheck(Number.isInteger(n)&&n>0&&n<=60&&Number.isInteger(expected)&&expected>0&&expected<=306,503,'Cấu hình dữ liệu lịch sử chưa hợp lệ.');
 const rows=[];for(let i=1;i<=n;i++){const p=JSON.parse(env['LEGACY_PART_'+i]||'null');requireCheck(Array.isArray(p),503,'Thiếu dữ liệu lịch sử.');rows.push(...p)}
 requireCheck(rows.length===expected,503,'Số lượng hồ sơ lịch sử không khớp.');
 const staff=(await db.prepare('SELECT id FROM staff').all()).results,ids=new Set(staff.map(x=>x.id)),keys=new Set(),source=new Set();
 const validScore=s=>s===null||typeof s==='number'&&Number.isFinite(s)&&s>=0&&s<=100;
 for(const r of rows){requireCheck(Array.isArray(r)&&r.length===9,503,'Hồ sơ lịch sử không đúng cấu trúc.');const [owner,period,sourceId,role,ls,sc,finalScore,approved,derived]=r;const key=owner+'|'+period;
 requireCheck(ids.has(owner)&&['2026-09','2026-10','2026-11'].includes(period)&&typeof sourceId==='string'&&sourceId.startsWith('PDG_REAL_')&&sourceId.length<=160&&!keys.has(key)&&!source.has(sourceId)&&['GV','GVCN','NV','TT','TP','PHT'].includes(role)&&Array.isArray(ls)&&ls.length===4&&ls.every(x=>x===null||levels.includes(x))&&levels.includes(ls[3])&&Array.isArray(sc)&&sc.length===4&&sc.every(validScore)&&validScore(finalScore)&&typeof approved==='string'&&approved.length<=150&&Array.isArray(derived)&&derived.length===2&&derived.every(x=>typeof x==='boolean'),503,'Hồ sơ lịch sử cần đối chiếu lại.');keys.add(key);source.add(sourceId)}
 for(let i=0;i<rows.length;i+=40){const batch=rows.slice(i,i+40).map(r=>{const [owner,period,sourceId,role,ls,sc,finalScore,approved,derived]=r;return db.prepare('INSERT OR IGNORE INTO legacy_results(owner,period,source_id,data,imported_at) SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM forms WHERE owner=? AND period=?)').bind(owner,period,sourceId,JSON.stringify({role,levels:ls,scores:sc,finalScore,approved,derived}),now(),owner,period)});await db.batch(batch)}
 const count=await db.prepare('SELECT COUNT(*) AS n FROM legacy_results').first();
 await db.prepare('INSERT OR IGNORE INTO settings(key,value) VALUES(?,?)').bind(legacyMarker,JSON.stringify({expected,imported:count.n,at:now()})).run();
}
async function legacyStatus(env,a){requireCheck(a.admin,403,'Chỉ quản trị viên.');await ensureLegacy(env);const rows=(await env.DB.prepare('SELECT period,COUNT(*) AS count FROM legacy_results GROUP BY period ORDER BY period').all()).results;return {periods:rows,total:rows.reduce((s,r)=>s+r.count,0),expected:Number(env.LEGACY_EXPECTED||0),unresolved:2}}
async function state(env,a,period){
 await ensureLegacy(env);
 const all=(await env.DB.prepare('SELECT id,name,role,team,campus,active,archived_at FROM staff').all()).results;
 const map=new Map(all.map(p=>[p.id,p]));
 const rows=(await env.DB.prepare('SELECT owner,version,data FROM forms WHERE period=?').bind(period).all()).results;
 const forms=rows.map(r=>({...JSON.parse(r.data),version:r.version})).filter(f=>map.has(f.owner)&&canRead(a,map.get(f.owner),f));
 const ids=new Set(all.filter(p=>p.active&&inScope(a,p)).map(p=>p.id));
 forms.forEach(f=>{ids.add(f.owner);f.reviews.forEach(r=>ids.add(r.by));f.history.forEach(h=>ids.add(h.by))});
 ids.add(a.id);
 const historical=await env.DB.prepare('SELECT data FROM legacy_results WHERE owner=? AND period=?').bind(a.id,period).first();
 return {historical:historical?JSON.parse(historical.data):null,actor:{...publicStaff(a),admin:!!a.admin,authMode:a.authMode},people:[...all.filter(p=>ids.has(p.id)).map(publicStaff),...(all.some(p=>p.id===a.id)?[]:[publicStaff(a)])],forms};
}
async function reportData(env,a,from,to,adminScope=false){
 if(adminScope){
  requireCheck(a.admin,403,'Chỉ quản trị viên được xem báo cáo toàn trường.');
  a={...a,role:'HT'};
 }
 await ensureLegacy(env);
 const months=reportMonths(from,to);requireCheck(months.length,400,'Chọn khoảng tháng hợp lệ, tối đa 12 tháng.');
 requireCheck(a.role!=='ADMIN',403,'Tài khoản ADMIN thuần không có phạm vi đánh giá.');
 const staff=(await env.DB.prepare('SELECT id,name,role,team,campus,active,archived_at FROM staff').all()).results;
 const scope=new Set(staff.filter(p=>reportIncludes(a,p)).map(p=>p.id));
 const condition=a.role==='HT'?" AND s.role NOT IN ('ADMIN','HT')":a.role==='PHT'?" AND s.campus=? AND s.role IN ('GV','GVCN','NV','TT','TP')":leader(a)?" AND s.team=? AND s.role IN ('GV','GVCN','NV')":' AND s.id=?';
 const args=a.role==='HT'?[from,to]:[from,to,a.role==='PHT'?a.campus:leader(a)?a.team:a.id];
 const raw=(await env.DB.prepare('SELECT f.owner,f.period,f.data FROM forms f JOIN staff s ON s.id=f.owner WHERE f.period>=? AND f.period<=?'+condition).bind(...args).all()).results;
 const forms=raw.filter(r=>scope.has(r.owner)).map(r=>({...JSON.parse(r.data),owner:r.owner,period:r.period}));
 const historical=(await env.DB.prepare('SELECT f.owner,f.period,f.data FROM legacy_results f JOIN staff s ON s.id=f.owner WHERE f.period>=? AND f.period<=?'+condition).bind(...args).all()).results;
 const existing=new Set(forms.map(f=>f.owner+'|'+f.period));for(const r of historical)if(scope.has(r.owner)&&!existing.has(r.owner+'|'+r.period))forms.push({owner:r.owner,period:r.period,legacy:JSON.parse(r.data)});
 const recorded=new Set(forms.map(f=>f.owner));return buildReport(a,staff.filter(p=>!p.archived_at||recorded.has(p.id)),forms,months)
}
async function saveSelf(env,a,b){
 requireCheck(route(a).length>0,403,'Tài khoản này không tự đánh giá.');
 const period=periodValue(b.period);await ensureLegacy(env);requireCheck(!await env.DB.prepare('SELECT 1 FROM legacy_results WHERE owner=? AND period=?').bind(a.id,period).first(),409,'Kỳ này đã có kết quả lịch sử được duyệt; không tạo phiếu mới.');const old=await getForm(env.DB,a.id,period);
 requireCheck(!old||['draft','return'].includes(old.status),409,'Phiếu đã trình, không thể sửa trực tiếp.');
 const expected=old?.version||0;requireCheck(b.version===expected,409,'Phiếu đã thay đổi. Tải lại trước khi lưu.');
 const criteria=old?.criteriaSnapshot||criteriaFor(a);
 requireCheck(sum(criteria.map(r=>r[1]))===100,503,'Chưa có bộ tiêu chí đúng cho vị trí này.');
 const scores=validScores(b.scores,criteria),strength=validateText(b.strength,'ưu điểm',!!b.submit),weakness=validateText(b.weakness,'hạn chế',!!b.submit),selfLevel=validLevel(b.selfLevel);
 if(b.submit){const next=route(a)[0];const all=(await env.DB.prepare('SELECT id,role,team,campus,active FROM staff WHERE active=1').all()).results;requireCheck(all.some(p=>canReview(p,a,{status:next})),409,'Chưa có người đánh giá được phân quyền. Liên hệ quản trị viên.')}
 const f={id:a.id,owner:a.id,period,criteriaKey:old?.criteriaKey||criteriaKey(a),criteriaSnapshot:criteria,scores,strength,weakness,selfLevel,status:b.submit?route(a)[0]:'draft',reviews:[],history:[...(old?.history||[]),{by:a.id,action:b.submit?'Trình phiếu tự đánh giá':'Lưu nháp',at:displayTime()}]};
 const result=await statusWrite(env.DB,f,expected);requireCheck(result.meta.changes===1,409,'Phiếu đã thay đổi. Tải lại và thử lại.');return {ok:true}
}
async function review(env,a,b){
 const period=periodValue(b.period);const p=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(String(b.owner||'')).first();
 requireCheck(p,404,'Không tìm thấy phiếu.');
 const f=await getForm(env.DB,p.id,period);requireCheck(f&&canReview(a,p,f),403,'Phiếu không thuộc thẩm quyền hoặc đã được xử lý.');
 requireCheck(f.version===b.version,409,'Phiếu đã thay đổi. Tải lại trước khi xử lý.');
 const comment=validateText(b.comment,'nhận xét hoặc lý do trả lại',true);requireCheck(typeof b.approve==='boolean',400,'Hành động không hợp lệ.');
 if(!b.approve){f.status='return';f.reviews=[];f.history.push({by:a.id,action:'Trả lại phiếu: '+comment,at:displayTime()})}
 else{
   const first=f.reviews.length===0,level=validLevel(b.level);const scores=first?validScores(b.scores,f.criteriaSnapshot):null;
   const steps=route(p),index=steps.indexOf(f.status);requireCheck(index>=0,409,'Trạng thái phiếu không hợp lệ.');
   const next=steps[index+1]||'done';
   if(next!=='done'){const all=(await env.DB.prepare('SELECT id,role,team,campus,active FROM staff WHERE active=1').all()).results;requireCheck(all.some(x=>canReview(x,p,{status:next})),409,'Chưa có người nhận cấp tiếp theo. Liên hệ quản trị viên.')}
   f.reviews.push({stage:f.status,by:a.id,level,comment,...(first?{scores,score:sum(scores)}:{})});f.status=next;f.history.push({by:a.id,action:next==='done'?'Duyệt kết quả cuối cùng':'Đánh giá và chuyển cấp trên',at:displayTime()});
 }
 const result=await statusWrite(env.DB,f,f.version);requireCheck(result.meta.changes===1,409,'Phiếu đã được người khác xử lý. Tải lại.');return {ok:true}
}
async function adminStaff(env,a,b){
 requireCheck(a.admin,403,'Chỉ quản trị viên được quản lý tài khoản.');
 const id=String(b.id||''),old=id?await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(id).first():null;
 requireCheck(!id||old,404,'Không tìm thấy nhân sự.');
 requireCheck(!old||old.role!=='ADMIN',403,'Không được sửa tài khoản quản trị nguồn.');
 requireCheck(!old||!old.archived_at,409,'Nhân sự đã xóa khỏi danh sách; cần khôi phục trước khi sửa.');
 const name=validateText(b.name,'họ tên',true),email=cleanEmail(b.email),role=String(b.role||''),team=validateText(b.team,'tổ',true),campus=Number(b.campus),active=b.active===true?1:0;
 requireCheck(name.length<=200&&team.length<=150&&roleCodes.includes(role)&&role!=='ADMIN'&&Number.isInteger(campus)&&campus>=0&&campus<=3,400,'Thông tin nhân sự không hợp lệ.');
 requireCheck(!active||validEmail(email),400,'Tài khoản hoạt động phải có email hợp lệ.');requireCheck(!email||validEmail(email),400,'Email không hợp lệ.');
 if(old?.identity_id&&old.email!==email)throw new HttpError(409,'Tài khoản đã gắn đăng nhập. Không tự đổi email; cần xử lý xác minh riêng.');
 if(old&&(old.role!==role||old.team!==team||old.campus!==campus)){const has=await env.DB.prepare('SELECT 1 FROM forms WHERE owner=? LIMIT 1').bind(id).first();requireCheck(!has,409,'Đã có phiếu theo chức vụ cũ. Không đổi vai trò khi chưa xử lý hồ sơ lịch sử.')}
 const duplicate=email?await env.DB.prepare('SELECT id FROM staff WHERE email=? AND id<>?').bind(email,id).first():null;requireCheck(!duplicate,409,'Email đã được gán cho tài khoản khác.');
 const newId=id||('vc-'+crypto.randomUUID());if(old)await env.DB.prepare('UPDATE staff SET email=?,name=?,role=?,team=?,campus=?,active=?,issue=? WHERE id=?').bind(email||null,name,role,team,campus,active,active?'':'Tạm khóa bởi quản trị viên',id).run();else await env.DB.prepare('INSERT INTO staff(id,email,name,role,team,campus,active,issue) VALUES(?,?,?,?,?,?,?,?)').bind(newId,email||null,name,role,team,campus,active,active?'':'Chưa kích hoạt').run();return {ok:true};
}
async function adminArchiveStaff(env,a,b,restore=false){
 requireCheck(a.admin,403,'Chỉ quản trị viên được xóa hoặc khôi phục nhân sự.');
 const p=await env.DB.prepare('SELECT * FROM staff WHERE id=?').bind(String(b.id||'')).first();
 requireCheck(p,404,'Không tìm thấy nhân sự.');
 requireCheck(p.role!=='ADMIN'&&p.id!==a.id&&(!p.email||cleanEmail(p.email)!==cleanEmail(env.ADMIN_EMAIL)),403,'Không được xóa hoặc khôi phục tài khoản ADMIN.');
 if(restore){requireCheck(p.archived_at,409,'Nhân sự chưa bị xóa.');await env.DB.prepare('UPDATE staff SET active=COALESCE(archived_active,0),archived_at=NULL,archived_active=NULL WHERE id=? AND archived_at IS NOT NULL').bind(p.id).run();return {ok:true}}
 requireCheck(!p.archived_at,409,'Nhân sự đã được xóa khỏi danh sách.');
 const pending=await env.DB.prepare("SELECT 1 FROM forms WHERE owner=? AND status<>'done' LIMIT 1").bind(p.id).first();requireCheck(!pending,409,'Nhân sự còn phiếu chưa hoàn tất. Cần hoàn thành quy trình trước khi xóa.');
 const result=await env.DB.prepare("UPDATE staff SET archived_at=?,archived_active=active,active=0 WHERE id=? AND archived_at IS NULL AND NOT EXISTS (SELECT 1 FROM forms WHERE owner=? AND status<>'done')").bind(now(),p.id,p.id).run();requireCheck(result.meta.changes===1,409,'Nhân sự vừa thay đổi hoặc còn phiếu chưa hoàn tất.');
 await env.DB.prepare('DELETE FROM password_sessions WHERE staff_id=?').bind(p.id).run();return {ok:true};
}
async function api(request,env,url){
 try{
 if(request.method==='POST'&&url.pathname==='/api/auth/login')return await passwordLogin(request,env,await requireJSON(request));
 if(request.method==='POST'&&url.pathname==='/api/auth/change')return await passwordChange(request,env,await requireJSON(request));
 if(request.method==='POST'&&url.pathname==='/api/auth/logout'){await requireJSON(request);const token=cookieToken(request);if(token)await env.DB.prepare('DELETE FROM password_sessions WHERE token_hash=?').bind(await sha(token)).run();return cookieResponse({ok:true})}
 const a=await getActor(request,env);
 if(request.method==='POST'&&url.pathname==='/api/admin/archive-staff')return asJSON(await adminArchiveStaff(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/restore-staff')return asJSON(await adminArchiveStaff(env,a,await requireJSON(request),true));
 if(request.method==='POST'&&url.pathname==='/api/admin/issue-password')return asJSON(await issuePassword(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/reset-password')return asJSON(await resetPassword(env,a,await requireJSON(request)));
 if(request.method==='GET'&&url.pathname==='/api/admin/legacy-status')return asJSON(await legacyStatus(env,a));
 if(request.method==='GET'&&url.pathname==='/api/report')return asJSON(await reportData(env,a,url.searchParams.get('from'),url.searchParams.get('to'),url.searchParams.get('scope')==='admin'));
 if(request.method==='GET'&&url.pathname==='/api/state')return asJSON(await state(env,a,periodValue(url.searchParams.get('period'))));
 if(request.method==='GET'&&url.pathname==='/api/admin/staff'){requireCheck(a.admin,403,'Chỉ quản trị viên.');const r=await env.DB.prepare('SELECT s.id,s.email,s.name,s.role,s.team,s.campus,s.active,s.issue,s.identity_id,s.archived_at,CASE WHEN c.staff_id IS NOT NULL AND c.email=s.email THEN 1 ELSE 0 END AS has_password,c.must_change AS password_pending FROM staff s LEFT JOIN password_accounts c ON c.staff_id=s.id ORDER BY s.name').all();return asJSON({staff:r.results.map(p=>({...p,linked:!!p.identity_id,identity_id:undefined}))})}
 if(request.method==='POST'&&url.pathname==='/api/self')return asJSON(await saveSelf(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/review')return asJSON(await review(env,a,await requireJSON(request)));
 if(request.method==='POST'&&url.pathname==='/api/admin/staff')return asJSON(await adminStaff(env,a,await requireJSON(request)));
 throw new HttpError(404,'Không tìm thấy chức năng.');
 }catch(e){if(e instanceof HttpError)return asJSON({error:e.message},e.status);console.error('DGVC request failed',e?.name||'Error');return asJSON({error:'Hệ thống tạm thời chưa xử lý được. Vui lòng thử lại.'},503);}
}
const htmlHeaders={'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
export default {async fetch(request,env){
 const url=new URL(request.url);
 if(url.pathname.startsWith('/api/'))return api(request,env,url);
 if(request.method!=='GET'&&request.method!=='HEAD')return new Response('Method not allowed',{status:405});
 if(url.pathname==='/demo'||url.pathname==='/demo/'){
  try{const a=await getActor(request,env);requireCheck(a.admin,403,'Chỉ quản trị viên được kiểm thử.');return new Response(assets.demo,{headers:htmlHeaders})}catch(e){return new Response('Không có quyền truy cập khu vực kiểm thử.',{status:e.status||503,headers:htmlHeaders})}
 }
 if(url.pathname==='/'){try{await ensureLegacy(env)}catch(e){console.error('Legacy import pending:',e?.name||'Error')}return new Response(assets.prod,{headers:htmlHeaders});}
 const map={'/styles.css':['styles','text/css'],'/criteria.js':['criteria','application/javascript'],'/prod.js':['prodjs','application/javascript'],'/app.js':['demojs','application/javascript'],'/report-data.js':['reportdata','application/javascript'],'/report-ui.js':['reportui','application/javascript'],'/report-xlsx.js':['reportxlsx','application/javascript']};
 if(map[url.pathname]){const [key,type]=map[url.pathname];return new Response(assets[key],{headers:{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}})}
 return new Response('Not found',{status:404});
}};
