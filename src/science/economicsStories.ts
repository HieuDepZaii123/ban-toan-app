/** Fictional examples. The figures refer to the initial settings of each graph. */
type Story = {
  title: string;
  paragraphs: string[];
  experiment: string;
};

export const economicsStories = {
  pricing: {
    vi: {
      title: "Đề bài còn thiếu một người",
      paragraphs: [
        "Tối ấy, mẹ định hạ giá túi vải từ 250.000 xuống 200.000 đồng. “Biết đâu mai mình bán được gấp đôi.” An đã lấy ra hai chục chiếc hộp thì chợt nhớ đến đồ thị giá bán trên Bàn Toán.",
        "Một chiếc túi hết 120.000 đồng tiền vải và phụ liệu. Mẹ trả 30.000 đồng tiền giao mỗi chiếc, sàn thu 20% giá bán. Giá cũ còn lại 50.000 đồng một chiếc, giá mới chỉ còn 10.000. Muốn thu về bằng mười chiếc hôm nay, mai mẹ phải may năm mươi chiếc.",
        "“Thế con định cho mẹ ngủ vào tháng sau à?” Mẹ cười rồi lấy bút gõ vào cuốn sổ. “Mà tiền công mẹ đâu?”",
        "An cộng thêm 20.000 đồng công may mỗi chiếc. Ở giá 200.000 đồng, mỗi đơn giờ lỗ 10.000 đồng. Cậu cất bớt mười chiếc hộp. Trong sổ, ngay dưới dòng tiền vải, An kẻ thêm một dòng cho mẹ.",
      ],
      experiment: "Tính cả công may và tìm giá để vẫn lãi 50.000 đồng",
    },
    en: {
      title: "The missing person in the problem",
      paragraphs: [
        "Mum was about to cut the price of a cloth bag from 250,000 to 200,000 VND. “We might sell twice as many tomorrow.” An had already laid out twenty boxes when he remembered the pricing graph on Bàn Toán.",
        "Fabric and supplies cost 120,000 VND per bag. Mum paid 30,000 for each delivery and the platform took 20% of the selling price. That left 50,000 per bag at the old price and only 10,000 at the new one. To match today’s ten bags, Mum would have to sew fifty tomorrow.",
        "“Am I meant to catch up on sleep next month?” Mum laughed, tapping the notebook with her pen. “And where’s my pay?”",
        "An added 20,000 VND per bag for sewing. At 200,000, each order now lost 10,000. He put ten boxes away. In the notebook, just below the cost of fabric, he drew a new line for Mum.",
      ],
      experiment: "Include Mum’s pay and find the price for a 50,000 VND profit",
    },
  },
  travel: {
    vi: {
      title: "Con đường ngắn làm chiếc xe đắt hơn",
      paragraphs: [
        "Chị Hà giao túi cho mẹ An. Hôm đi xem xe, chị khoanh ngay chiếc xe điện. Nó đắt hơn xe xăng 8 triệu đồng, nhưng theo sổ chạy xe của chị, mỗi tháng tiền điện và bảo dưỡng chỉ khoảng 300.000 đồng, so với 900.000 đồng cho xe xăng.",
        "Trên Bàn Toán, hai đường chi phí gặp nhau trong tháng thứ mười bốn. Hà vừa định gấp sổ thì An hỏi, “Tháng sau kho chuyển về đầu ngõ, chị còn chạy xa thế không?”",
        "Hà tính lại theo tuyến mới. Nếu mỗi tháng chỉ tiết kiệm được 200.000 đồng, phải mất 40 tháng mới bù đủ tiền mua xe. Chị dự định làm tuyến này hai năm. Trước khi về, chị xin cửa hàng cho giữ tờ báo giá, còn tiền đặt cọc vẫn nằm trong túi.",
      ],
      experiment: "Thử tuyến mới với chi phí mỗi tháng 400.000 và 200.000 đồng",
    },
    en: {
      title: "The shortcut that made a scooter dearer",
      paragraphs: [
        "Hà delivered bags for An’s mum. At the dealership she circled the electric scooter. It cost 8 million VND more, but her route book suggested power and servicing would cost just 300,000 a month, compared with 900,000 for petrol and servicing.",
        "The two cost lines on Bàn Toán met during month fourteen. Just as Hà closed her notebook, An asked, “When the warehouse moves to the end of our street next month, will you still ride that far?”",
        "Hà worked through the shorter route. Saving only 200,000 VND each month would mean waiting 40 months to recover the extra cost. She planned to work that route for two years. She took the written quote home and kept the deposit in her pocket.",
      ],
      experiment: "Try monthly costs of 400,000 and 200,000 VND on the new route",
    },
  },
  machine: {
    vi: {
      title: "Mười hai ô vuông trên tường",
      paragraphs: [
        "Chiếc máy may mới giá 24 triệu đồng. Mẹ bảo mỗi tháng có thể dành ra 2 triệu. An nhẩm ngay, “Mười hai tháng. Vậy mình trả góp mười hai tháng cũng vừa!”",
        "Trên Bàn Toán, An kéo thời hạn vay về một năm. Nếu vay đủ tiền máy với lãi 0,75% mỗi tháng trên dư nợ còn lại, mỗi kỳ phải trả gần 2,1 triệu đồng. Khoản thiếu nằm ngay ở tháng đầu tiên.",
        "Máy cũ vẫn chạy tốt. Mẹ vẽ mười hai ô vuông lên tờ lịch. Với lãi tiết kiệm 0,4% mỗi tháng và giá máy giữ nguyên, lần gửi cuối tháng thứ mười hai sẽ vừa đủ vượt mốc. An xin tô ô đầu tiên. Mẹ đưa bút, “Đợi cuối tháng, con ạ.”",
      ],
      experiment: "Thử để dành 3 triệu đồng mỗi tháng thay vì 2 triệu",
    },
    en: {
      title: "Twelve squares on the wall",
      paragraphs: [
        "A new sewing machine cost 24 million VND. Mum could set aside 2 million a month. “Twelve months,” An said. “So we can afford twelve instalments!”",
        "On Bàn Toán, An set the loan term to one year. Borrowing the full price at 0.75% a month on the outstanding balance meant paying nearly 2.1 million each month. They would fall short on the very first payment.",
        "The old machine still worked. Mum drew twelve squares on the calendar. At 0.4% monthly interest, with the price unchanged, the deposit at the end of month twelve would take them past the target. An asked to colour in the first square. Mum handed him a pen. “End of the month, love.”",
      ],
      experiment: "Try saving 3 million VND a month instead of 2 million",
    },
  },
  basket: {
    vi: {
      title: "Cuốn sổ tính bằng mét vải",
      paragraphs: [
        "Bà ngoại giữ một cuốn sổ lạ. Bên cạnh số tiền để dành, bà ghi cả số mét vải, cuộn chỉ và chiếc khóa kéo mua được. An hỏi sao bà chịu khó ghi đến hai lần.",
        "Bà đố An thử tính trên Bàn Toán. Giả sử gửi 100 triệu đồng, lãi kép 5% một năm, còn giá cả giỏ vật liệu của bà tăng đều 8% một năm. Năm năm sau, số dư lên gần 127,6 triệu đồng. Quy về giá hôm nay, từng ấy tiền chỉ mua được lượng vật liệu trị giá khoảng 86,9 triệu.",
        "An lật lại trang đầu. Giờ cậu hiểu vì sao mỗi lần ra chợ về, bà lại sửa cột bên phải dù chẳng rút một đồng nào.",
      ],
      experiment: "Cho giá giỏ vật liệu tăng bằng lãi suất và nhìn đường sức mua",
    },
    en: {
      title: "A ledger measured in metres",
      paragraphs: [
        "Grandma kept an unusual ledger. Beside her savings she wrote how many metres of fabric, spools of thread and zips they could buy. An asked why she wrote everything down twice.",
        "Grandma set him a puzzle on Bàn Toán. Suppose 100 million VND earned 5% compound interest a year while her basket of supplies rose in price by 8% each year. Five years later the balance would be almost 127.6 million. At today’s prices it would buy just 86.9 million VND worth of supplies.",
        "An turned back to the first page. Now he knew why Grandma revised the right-hand column after every trip to the market, even when she hadn’t withdrawn a single đồng.",
      ],
      experiment: "Match price growth to the savings rate and watch the purchasing power line",
    },
  },
  reserve: {
    vi: {
      title: "Chiếc phong bì được phép mở",
      paragraphs: [
        "Trên phong bì mẹ ghi “Ba tháng”. An cứ tưởng sau ba tháng là được mở. Đến tháng thứ sáu, mẹ vẫn lắc đầu.",
        "Hai mẹ con mở lại bài lập quỹ trên Bàn Toán. Nhà thu 22 triệu đồng mỗi tháng, chi 15 triệu. Nếu dành hết 7 triệu còn lại, sáu tháng mới có 42 triệu. Muốn đủ tiền sống ba tháng, nhà cần 45 triệu. An viết thêm vào phong bì hai chữ “chi tiêu”.",
        "Sang tháng thứ tám, mái nhà dột ngay trên bàn cắt vải. Nhìn mẹ lấy tiền gọi thợ, An tiếc mấy tháng dành dụm. Mẹ đặt chiếc chậu xuống hứng nước rồi bảo, “Con nghĩ mẹ để dành tiền cho ngày nào?”",
        "Tối ấy, An ghi khoản sửa mái vào sổ. Ngay bên dưới, cậu ghi ngày bắt đầu để dành lại.",
      ],
      experiment: "Nếu chi phí lên 16 triệu đồng mỗi tháng, thử tính lại ngày đủ quỹ",
    },
    en: {
      title: "The envelope they could open",
      paragraphs: [
        "Mum had written “Three months” on an envelope. An assumed they could open it in three months. Six months in, Mum was still shaking her head.",
        "They reopened the emergency fund lesson on Bàn Toán. The family brought in 22 million VND a month and spent 15 million. Even saving all 7 million left over gave them only 42 million after six months. Three months of living costs came to 45 million. An added two words to the envelope, “of expenses”.",
        "In month eight the roof sprang a leak right over the cutting table. As Mum reached for the money to pay for repairs, An thought of all those months of saving. Mum put a basin under the drip. “What day did you think we were saving for?”",
        "That evening An entered the cost of the repairs in the ledger. On the line below, he wrote the date they would start saving again.",
      ],
      experiment: "Try monthly expenses of 16 million VND and check when the fund is ready",
    },
  },
} satisfies Record<string, Record<"vi" | "en", Story>>;
