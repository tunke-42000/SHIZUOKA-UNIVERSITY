
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// === 学科別データ（就職・進学） ===
const companyData = {
  "情報科学科": {
    就職: [
      {
        name: "アイチ情報システム",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 300,
        salary: 550,
        description: "自治体・製造業向けのシステム開発に強み。",
        url: "https://www.openwork.jp/company.php?m_id=a0C100000128stB&utm_source=chatgpt.com"
      },
      {
        name: "SMK",
        industry: "メーカー",
        location: "東京都品川区",
        employees: 6000,
        salary: 650,
        description: "電子部品メーカー。スマートデバイスや車載向け製品で世界展開。",
        url: "https://www.openwork.jp/company.php?m_id=a0910000000FrR0&utm_source=chatgpt.com"
      },
      {
        name: "FFRIセキュリティ",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 200,
        salary: 750,
        description: "AI・機械学習を用いたマルウェア対策を提供する国産セキュリティ企業。",
        url: "https://www.openwork.jp/company.php?m_id=a0C1000000awnu8&utm_source=chatgpt.com"
      },
      {
        name: "NECソリューションイノベータ",
        industry: "IT・通信",
        location: "東京都江東区",
        employees: 12000,
        salary: 720,
        description: "NECグループ中核のSIer。官公庁・金融・通信など幅広いシステム構築。",
        url: "https://www.openwork.jp/company.php?m_id=a0C1000000XyofD&utm_source=chatgpt.com"
      },
      {
        name: "各務原市",
        industry: "公務員・自治体",
        location: "岐阜県各務原市",
        employees: 1000,
        salary: 550,
        description: "岐阜県南部に位置する自治体。地域DXや行政情報化に注力。"
      },
      {
        name: "科学情報システムズ",
        industry: "IT・通信",
        location: "東京都新宿区",
        employees: 800,
        salary: 650,
        description: "理系分野向けソフトウェア開発や研究支援システムを提供。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000006QKdt&utm_source=chatgpt.com"
      },
      {
        name: "キオクシアシステムズ",
        industry: "メーカー",
        location: "神奈川県横浜市",
        employees: 1500,
        salary: 700,
        description: "半導体大手キオクシアのグループ会社。フラッシュメモリ製造を支援。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000wRK4y&utm_source=chatgpt.com"
      },
      {
        name: "静銀ITソリューション",
        industry: "IT・通信",
        location: "静岡県静岡市",
        employees: 300,
        salary: 600,
        description: "静岡銀行グループのシステム会社。金融システムの開発・運用を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C10000013Fc1P"
      },
      {
        name: "SHIFT",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 8000,
        salary: 720,
        description: "ソフトウェアテスト・品質保証のリーディングカンパニー。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000Y1NK2"
      },
      {
        name: "シンプレクス・ホールディングス",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 1200,
        salary: 900,
        description: "金融機関向けシステムコンサル・開発で国内トップクラス。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001BoRpc"
      },
      {
        name: "スズキ",
        industry: "メーカー",
        location: "静岡県浜松市",
        employees: 15000,
        salary: 710,
        description: "軽自動車・二輪車で国内外に展開する大手自動車メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Hfu8"
      },
      {
        name: "鈴与システムテクノロジー",
        industry: "IT・通信",
        location: "静岡県静岡市",
        employees: 400,
        salary: 580,
        description: "鈴与グループの情報システム会社。物流・商社向け基幹システム開発を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000nm55R"
      },
      {
        name: "スター精密",
        industry: "メーカー",
        location: "静岡県菊川市",
        employees: 550,
        salary: 800,
        description: "精密自動旋盤やレシートプリンタなどを製造するグローバル精密機器メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frbr"
      },
      {
        name: "ソフトクリエイトホールディングス",
        industry: "IT・通信",
        location: "東京都渋谷区",
        employees: 1000,
        salary: 700,
        description: "クラウド・セキュリティ・ECサイト構築など幅広いソリューションを展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000kSMXL"
      },
      {
        name: "ソリトンシステムズ",
        industry: "IT・通信",
        location: "東京都新宿区",
        employees: 500,
        salary: 730,
        description: "情報セキュリティ・リモートアクセス分野の老舗ベンダー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fqqv"
      },
      {
        name: "ドコモCS北陸",
        industry: "IT・通信",
        location: "石川県金沢市",
        employees: 600,
        salary: 580,
        description: "NTTドコモの地域拠点。通信ネットワークの保守・運用を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000qdO6h"
      },
      {
        name: "豊田自動織機",
        industry: "メーカー",
        location: "愛知県刈谷市",
        employees: 23000,
        salary: 750,
        description: "トヨタグループの中核企業。産業車両・自動車部品の開発製造を行う。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrI3"
      },
      {
        name: "ドリームキャリア",
        industry: "サービス・その他",
        location: "東京都新宿区",
        employees: 200,
        salary: 500,
        description: "就職支援やキャリア教育を行う企業。新卒採用・転職支援に注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0C30000002iACR"
      },
      {
        name: "日本電気（NEC）",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 10000,
        salary: 780,
        description: "通信インフラやAI、IoTなど幅広い分野を担う日本を代表するIT企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrPk"
      },
      {
        name: "パソナ日本総務部",
        industry: "サービス・その他",
        location: "東京都千代田区",
        employees: 12000,
        salary: 600,
        description: "総合人材サービス企業パソナグループの総務系部門。",
        url:"https://www.openwork.jp/company.php?m_id=a0C10000016HRee"
      },
      {
        name: "パナソニックITS",
        industry: "IT・通信",
        location: "大阪府門真市",
        employees: 3000,
        salary: 720,
        description: "車載情報システムなど、ITS分野の開発を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002nayB"
      },
      {
        name: "パナソニックオートモーティブシステムズ",
        industry: "メーカー",
        location: "神奈川県横浜市",
        employees: 4000,
        salary: 750,
        description: "自動車向け電子制御システムの開発・製造。",
        url:"https://www.openwork.jp/company.php?m_id=a0C2x00000XGGFn"
      },
      {
        name: "パレットリンク",
        industry: "IT・通信",
        location: "静岡県浜松市",
        employees: 100,
        salary: 500,
        description: "Web制作やシステム開発を手がける浜松のIT企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001260uE&utm_source=chatgpt.com"
      },
      {
        name: "富士通",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 80000,
        salary: 770,
        description: "国内最大級の総合ICT企業。AI・クラウド・DX支援などを展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrPl"
      },
      {
        name: "ビズリーチ",
        industry: "IT・通信",
        location: "東京都渋谷区",
        employees: 1500,
        salary: 800,
        description: "転職プラットフォーム「ビズリーチ」を運営するHRテック企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000XzhW5&utm_source=chatgpt.com"
      },
      {
        name: "ヤマハコーポレートサービス",
        industry: "サービス・その他",
        location: "静岡県浜松市",
        employees: 300,
        salary: 550,
        description: "ヤマハグループのバックオフィス支援を担う。",
        url:"https://www.openwork.jp/company.php?m_id=a0C2x0000005P2E"
      },
      {
        name: "ヤマハ発動機",
        industry: "メーカー",
        location: "静岡県磐田市",
        employees: 20000,
        salary: 700,
        description: "二輪車・マリン製品などを製造する世界的メーカー。電子制御技術も注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWN"
      },
      {
        name: "日立システムズ",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 9000,
        salary: 720,
        description: "日立グループのITソリューション企業。社会インフラ・DX領域を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fs00&utm_source=chatgpt.com"
      },
      {
        name: "ローランド ディー.ジー.",
        industry: "メーカー",
        location: "静岡県浜松市",
        employees: 1000,
        salary: 680,
        description: "デジタルプリンタや切削機などを製造する精密機器メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrQs"
      }
    ],
    進学: [
      {
        name: "静岡大学大学院 情報学研究科",
        industry: "教育・研究",
        location: "静岡県浜松市",
        description: "情報学分野での専門研究を継続。AI・データサイエンス・情報社会など幅広い領域の研究者を育成。",
        url:""
      },
      {
        name: "東京工業大学大学院 情報理工学院",
        industry: "教育・研究",
        location: "東京都目黒区",
        description: "高度な情報理論・AI・システム開発を扱う日本有数の理工系大学院。研究成果の社会実装にも注力。",
        url:""
      },
      {
        name: "名古屋大学大学院 情報学研究科",
        industry: "教育・研究",
        location: "愛知県名古屋市",
        description: "データ科学・計算機科学・心理情報学など多領域を統合した情報学研究を推進。"
      },
      {
        name: "奈良先端科学技術大学院大学（NAIST）",
        industry: "教育・研究",
        location: "奈良県生駒市",
        description: "情報科学・バイオ・物質創成の3分野を柱とする大学院大学。英語による国際研究環境が整う。"
      },
      {
        name: "北陸先端科学技術大学院大学（JAIST）",
        industry: "教育・研究",
        location: "石川県能美市",
        description: "情報科学・知識科学を中心とした先端研究を展開。社会人学生・留学生も多く在籍。"
      }

    ]
  },

  "行動情報学科": {
    就職: [
      {
        name: "アウトソーシングテクノロジー",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 20000,
        salary: 520,
        description: "エンジニア派遣・開発請負を中心とした技術系アウトソーシング企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0C30000003LmGF"
      },
      {
        name: "アソウ・アルファ",
        industry: "IT・通信",
        location: "福岡県福岡市",
        employees: 2000,
        salary: 480,
        description: "麻生グループの技術者派遣企業。製造・IT分野で幅広い人材を育成・派遣。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000rWzfx"
      },
      {
        name: "イーグランド",
        industry: "不動産",
        location: "東京都千代田区",
        employees: 150,
        salary: 700,
        description: "中古住宅の再生販売を手掛ける不動産会社。仕入・販売を自社一貫で実施。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000XyNS6"
      },
      {
        name: "伊藤忠テクノソリューションズ（CTC）",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 9500,
        salary: 950,
        description: "伊藤忠商事グループのSIer。大規模インフラ構築やクラウド導入支援に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fr7B"
      },
      {
        name: "NECソリューションイノベータ",
        industry: "IT・通信",
        location: "東京都江東区",
        employees: 12000,
        salary: 730,
        description: "NECグループの中核SIer。公共・社会インフラ向けシステム開発が中心。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000XyofD"
      },
      {
        name: "遠州鉄道",
        industry: "運輸・サービス",
        location: "静岡県浜松市",
        employees: 1100,
        salary: 550,
        description: "鉄道・バス・不動産など多角経営を行う浜松の地域企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G0ll"
      },
      {
        name: "オービック",
        industry: "IT・通信",
        location: "東京都中央区",
        employees: 2500,
        salary: 750,
        description: "ERP・会計システムを提供する大手独立系SIer。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fr6X"
      },
      {
        name: "コムチュア",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 2200,
        salary: 700,
        description: "クラウド・DX領域に強みを持つ独立系SIer。AWSやSalesforce導入支援で成長中。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fqxz"
      },
      {
        name: "ジェイアール東海情報システム（JR-CIS）",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 1100,
        salary: 670,
        description: "JR東海グループのIT子会社。鉄道運行・予約システムなどを担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000uMJDU"
      },
      {
        name: "静岡銀行",
        industry: "金融",
        location: "静岡県静岡市",
        employees: 3000,
        salary: 680,
        description: "静岡県を中心に展開する地方銀行。IT・データ系人材の採用も進む。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frnx"
      },
      {
        name: "Sky",
        industry: "IT・通信",
        location: "大阪府大阪市",
        employees: 4000,
        salary: 720,
        description: "パッケージソフト『SKYSEA Client View』などを開発。SI事業も拡大中。",
        url:"https://www.openwork.jp/company.php?m_id=a0C30000005iuVH"
      },
      {
        name: "スズキ",
        industry: "メーカー",
        location: "静岡県浜松市",
        employees: 16000,
        salary: 700,
        description: "軽自動車・二輪車で国内外に展開する総合輸送機器メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Hfu8"
      },
      {
        name: "スタッフサービス・エンジニアリング",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 11000,
        salary: 500,
        description: "リクルートグループの技術者派遣会社。未経験からエンジニアを育成。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000HIBU"
      },
      {
        name: "関市役所",
        industry: "公務",
        location: "岐阜県関市",
        employees: 800,
        salary: 600,
        description: "岐阜県中部の自治体。地域産業と防災行政に力を入れる。",
        url:""
      },
      {
        name: "電算システム",
        industry: "IT・通信",
        location: "岐阜県岐阜市",
        employees: 1500,
        salary: 650,
        description: "金融・公共系のシステム開発やBPO事業を展開するSIer。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002WixM"
      },
      {
        name: "トヨタ自動車",
        industry: "メーカー",
        location: "愛知県豊田市",
        employees: 74000,
        salary: 850,
        description: "世界最大級の自動車メーカー。電動化・自動運転開発を推進。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrTr"
      },
      {
        name: "豊田自動織機ITソリューションズ",
        industry: "IT・通信",
        location: "愛知県刈谷市",
        employees: 900,
        salary: 680,
        description: "豊田自動織機グループのIT中核企業。製造業向けシステム開発を担う。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000mXAyu"
      },
      {
        name: "日亜化学工業",
        industry: "メーカー",
        location: "徳島県阿南市",
        employees: 8000,
        salary: 700,
        description: "世界的なLEDメーカー。青色LEDの開発で知られる。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002WZ90"
      },
      {
        name: "日本電気（NEC）",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 20000,
        salary: 780,
        description: "通信・AI・社会インフラシステムを手がける国内大手総合電機メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrPk"
      },
      {
        name: "ニトリホールディングス",
        industry: "小売・流通",
        location: "北海道札幌市",
        employees: 20000,
        salary: 680,
        description: "家具・インテリア販売を展開する国内最大手チェーン。物流・IT戦略にも注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000lN4lJ"
      },
      {
        name: "パナソニック",
        industry: "メーカー",
        location: "大阪府門真市",
        employees: 60000,
        salary: 780,
        description: "家電・住宅・車載部品など幅広い事業を持つ総合電機メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrQN"
      },
      {
        name: "浜松市役所",
        industry: "公務",
        location: "静岡県浜松市",
        employees: 8000,
        salary: 620,
        description: "静岡県西部の政令指定都市。防災・産業政策に注力。",
        url:""
      },
      {
        name: "浜松磐田信用金庫",
        industry: "金融",
        location: "静岡県浜松市",
        employees: 800,
        salary: 600,
        description: "浜松・磐田地域を地盤とする信用金庫。地域中小企業を支援。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000TrtYX"
      },
      {
        name: "日立ソリューションズ",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 5000,
        salary: 750,
        description: "日立グループのSIer。社会インフラ・セキュリティ・AIに強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrzR"
      },
      {
        name: "日本生命保険",
        industry: "金融",
        location: "大阪府大阪市",
        employees: 70000,
        salary: 760,
        description: "国内最大手の生命保険会社。営業職員による対面販売に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FqdL"
      },
      {
        name: "フューチャーイン",
        industry: "IT・通信",
        location: "群馬県前橋市",
        employees: 400,
        salary: 600,
        description: "地方自治体向けシステム開発に強みを持つ地域SIer。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000xAQD3"
      },
      {
        name: "松阪興産",
        industry: "メーカー",
        location: "三重県松阪市",
        employees: 500,
        salary: 650,
        description: "化学製品・樹脂素材を製造。環境対応製品の開発を進める。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G2Ld"
      },
      {
        name: "三菱総研DCS",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 2500,
        salary: 750,
        description: "三菱総研グループのSIer。金融・公共分野のシステム運用に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000HEEX"
      },
      {
        name: "矢崎総業",
        industry: "メーカー",
        location: "静岡県裾野市",
        employees: 20000,
        salary: 700,
        description: "自動車用ワイヤーハーネスの世界最大手。エネルギー関連事業も展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G2X8"
      },
      {
        name: "山形市役所",
        industry: "公務",
        location: "山形県山形市",
        employees: 900,
        salary: 600,
        description: "山形県の県庁所在地。地域振興と子育て支援政策に注力。",
        url:""
      },
      {
        name: "ヤマハコーポレートサービス",
        industry: "サービス",
        location: "静岡県浜松市",
        employees: 700,
        salary: 630,
        description: "ヤマハグループのシェアードサービス会社。人事・経理・ITを支援。",
        url:"https://www.openwork.jp/company.php?m_id=a0C2x0000005P2E"
      }

    ],
    進学: [
      {
        name: "静岡大学大学院 情報学研究科",
        industry: "教育・研究",
        location: "静岡県浜松市",
        description: "情報学・社会学・データサイエンスなど幅広い領域で研究を行う。地域社会との連携にも強み。",
        url:""
      },
      {
        name: "神戸大学法科大学院",
        industry: "教育・研究",
        location: "兵庫県神戸市",
        description: "法律実務家の養成を目的とする専門職大学院。理論と実務を融合した教育を実施。",
        url:""
      },
      {
        name: "筑波大学大学院 図書館情報メディア研究科",
        industry: "教育・研究",
        location: "茨城県つくば市",
        description: "情報メディア・図書館情報学・知識マネジメントなどの先端研究を推進。",
        url:""
      },
      {
        name: "東北大学大学院 情報科学研究科",
        industry: "教育・研究",
        location: "宮城県仙台市",
        description: "情報基盤科学や応用情報学など、基礎から応用まで幅広い分野の研究を展開。",
        url:""
      },
      {
        name: "北陸先端科学技術大学院大学（JAIST）",
        industry: "教育・研究",
        location: "石川県能美市",
        description: "情報科学・知識科学を中心に先端研究を実施。社会人学生・留学生も多く、多様な学びを提供。",
        url:""
      },
      {
        name: "横浜国立大学大学院 環境情報学府",
        industry: "教育・研究",
        location: "神奈川県横浜市",
        description: "情報・環境・経済を融合した学際研究を推進。データサイエンス教育にも力を入れている。",
        url:""
      }

    ]
  },

  "情報社会学科": {
    就職: [
      {
        name: "アイソルート",
        industry: "IT・通信",
        location: "東京都新宿区",
        employees: 300,
        salary: 650,
        description: "教育・医療・通信など多分野のシステム開発を行う独立系SIer。自社製品開発にも注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000dNMXk"
      },
      {
        name: "アクセンチュア",
        industry: "コンサル・IT",
        location: "東京都港区",
        employees: 21000,
        salary: 900,
        description: "世界最大級の経営・ITコンサルティング企業。DX推進・AI分析などで国内でも存在感。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G33n"
      },
      {
        name: "NECプラットフォームズ",
        industry: "メーカー（IT機器）",
        location: "神奈川県川崎市",
        employees: 4000,
        salary: 680,
        description: "NECグループの通信機器・IoT製品開発会社。POSやPBXなど業務機器を製造。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000mBGpq"
      },
      {
        name: "遠鉄システムサービス",
        industry: "IT・通信",
        location: "静岡県浜松市",
        employees: 400,
        salary: 600,
        description: "遠鉄グループの情報子会社。交通・流通・不動産などのシステムを開発。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000a9rxr"
      },
      {
        name: "グランバレイ",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 150,
        salary: 700,
        description: "データ分析・AI活用コンサルティングに特化した専門SIer。BIツール導入支援に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000UiArb"
      },
      {
        name: "CCNet",
        industry: "通信",
        location: "愛知県春日井市",
        employees: 350,
        salary: 550,
        description: "中部電力グループのケーブルテレビ・インターネット会社。地域密着型事業を展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001262GK"
      },
      {
        name: "ジェイテクトコラムシステム",
        industry: "メーカー（自動車部品）",
        location: "愛知県刈谷市",
        employees: 600,
        salary: 640,
        description: "ジェイテクトグループの自動車部品メーカー。ステアリングコラムを中心に開発・製造。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWB"
      },
      {
        name: "静岡銀行",
        industry: "金融",
        location: "静岡県静岡市",
        employees: 3000,
        salary: 680,
        description: "静岡県を中心に展開する地方銀行。IT・データ系人材の採用も進む。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frnx"
      },
      {
        name: "静岡県庁",
        industry: "公務",
        location: "静岡県静岡市",
        employees: 10000,
        salary: 640,
        description: "県全体の行政運営を担う地方自治体。防災・観光・産業政策に力を入れる。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000GW0x"
      },
      {
        name: "JALインフォテック",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 1700,
        salary: 720,
        description: "JALグループのIT子会社。航空関連システム・予約管理などを担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G1Me"
      },
      {
        name: "スズキ",
        industry: "メーカー（自動車）",
        location: "静岡県浜松市",
        employees: 16000,
        salary: 700,
        description: "軽自動車・二輪車で国内外に展開する総合輸送機器メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Hfu8"
      },
      {
        name: "鈴与システムテクノロジー",
        industry: "IT・通信",
        location: "静岡県静岡市",
        employees: 500,
        salary: 620,
        description: "鈴与グループの情報システム会社。物流・貿易・製造向けの業務システムを開発。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000nm55R"
      },
      {
        name: "SUBARU",
        industry: "メーカー（自動車）",
        location: "東京都渋谷区",
        employees: 17000,
        salary: 750,
        description: "自動車・航空宇宙分野を展開。AWD技術やEyeSightで知られるグローバルメーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWL"
      },
      {
        name: "中電シーティーアイ",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 1500,
        salary: 700,
        description: "中部電力グループの情報子会社。電力・エネルギー関連のシステム開発に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G1be"
      },
      {
        name: "東海テレビプロダクション",
        industry: "マスコミ・映像制作",
        location: "愛知県名古屋市",
        employees: 150,
        salary: 600,
        description: "東海テレビ放送のグループ会社。映像制作・編集・番組企画を手掛ける。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000poZEO"
      },
      {
        name: "トヨタシステムズ",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 3300,
        salary: 720,
        description: "トヨタグループの情報システム中核企業。生産・開発・物流のIT化を推進。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000SH9aE"
      },
      {
        name: "豊田自動織機ITソリューションズ",
        industry: "IT・通信",
        location: "愛知県刈谷市",
        employees: 900,
        salary: 680,
        description: "豊田自動織機グループのIT中核企業。製造業向けシステム開発を担う。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000mXAyu"
      },
      {
        name: "豊通シスコム",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 900,
        salary: 680,
        description: "豊田通商グループのIT子会社。ERP・クラウド導入支援に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001RNeSt"
      },
      {
        name: "名古屋市役所",
        industry: "公務",
        location: "愛知県名古屋市",
        employees: 16000,
        salary: 640,
        description: "愛知県の県庁所在地。都市行政・防災・交通政策など幅広い分野を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000Q4Q5G"
      },
      {
        name: "日本情報産業",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 800,
        salary: 650,
        description: "金融・公共・製造業向けシステムを展開する独立系SIer。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002ZSQ1"
      },
      {
        name: "ニトリホールディングス",
        industry: "小売・流通",
        location: "北海道札幌市",
        employees: 20000,
        salary: 680,
        description: "家具・インテリア販売を展開する国内最大手チェーン。物流・IT戦略にも注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000lN4lJ"
      },
      {
        name: "ニプロ",
        industry: "メーカー（医療機器）",
        location: "大阪府大阪市",
        employees: 7000,
        salary: 710,
        description: "医療機器・医薬品・ガラス製品を手掛ける総合医療メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrjN"
      },
      {
        name: "日立システムズ",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 9500,
        salary: 740,
        description: "日立グループのSIer。インフラ運用・セキュリティ・クラウド構築に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fs00"
      },
      {
        name: "日立社会情報サービス",
        industry: "IT・通信",
        location: "東京都荒川区",
        employees: 2000,
        salary: 700,
        description: "公共・医療・教育分野のシステムを担当する日立グループ会社。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000V6flZ"
      },
      {
        name: "日立ソリューションズ西日本",
        industry: "IT・通信",
        location: "広島県広島市",
        employees: 1000,
        salary: 680,
        description: "日立ソリューションズの西日本拠点。企業向けシステム開発・運用を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000jtiyg"
      },
      {
        name: "プラップジャパン",
        industry: "広告・広報",
        location: "東京都港区",
        employees: 400,
        salary: 650,
        description: "PR・広報コンサルティングを行う上場企業。危機管理広報にも強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fqkt"
      },
      {
        name: "ホンダ開発",
        industry: "サービス",
        location: "埼玉県和光市",
        employees: 3000,
        salary: 620,
        description: "本田技研工業のグループ会社。社員食堂・寮・販売などの福利厚生事業を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G2Ks"
      },
      {
        name: "本田技研工業（Honda）",
        industry: "メーカー（自動車）",
        location: "東京都港区",
        employees: 36000,
        salary: 820,
        description: "二輪・四輪・航空機などを展開する世界的モビリティ企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWI"
      },
      {
        name: "マイナビ",
        industry: "人材・メディア",
        location: "東京都千代田区",
        employees: 13000,
        salary: 680,
        description: "就職・転職・教育など幅広い情報サービスを展開する大手人材企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G2LD"
      },
      {
        name: "三菱電機ソフトウェア",
        industry: "IT・通信",
        location: "神奈川県鎌倉市",
        employees: 2500,
        salary: 720,
        description: "三菱電機グループのソフトウェア開発会社。制御・通信・社会インフラ系を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G2RR"
      },
      {
        name: "ヤマハ発動機",
        industry: "メーカー（輸送機器）",
        location: "静岡県磐田市",
        employees: 11000,
        salary: 740,
        description: "二輪車・船外機・ロボットなどを製造するグローバルメーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWN"
      }

    ],
    進学: [

      {
        name: "静岡大学大学院 情報学研究科",
        industry: "教育・研究",
        location: "静岡県浜松市",
        description: "情報学・社会情報学・データサイエンスなどの分野で高度な専門研究を行う。地域課題と連携した研究も盛ん。",
        url:""
      },
      {
        name: "東京大学大学院 情報理工学系研究科",
        industry: "教育・研究",
        location: "東京都文京区",
        description: "日本を代表する研究機関の一つ。AI、機械学習、情報システム、数理情報などの先端研究を推進。"
      },
      {
        name: "横浜国立大学大学院 環境情報学府",
        industry: "教育・研究",
        location: "神奈川県横浜市",
        description: "情報・経済・環境の分野を横断的に学ぶ学際的大学院。社会実装型データサイエンス教育にも注力。"
      },
      {
        name: "東北大学大学院 情報科学研究科",
        industry: "教育・研究",
        location: "宮城県仙台市",
        description: "情報基盤科学・応用情報学などを中心に、理論から応用まで幅広い分野で世界水準の研究を展開。"
      },
      {
        name: "慶應義塾大学大学院 政策・メディア研究科",
        industry: "教育・研究",
        location: "神奈川県藤沢市",
        description: "情報技術と社会・政策を融合した研究を行う大学院。メディア、データ分析、デザイン思考などに強み。"
      },
      {
        name: "横浜市立大学大学院 データサイエンス研究科",
        industry: "教育・研究",
        location: "神奈川県横浜市",
        description: "データサイエンスに特化した大学院。AI・統計解析を活用した課題解決型教育を展開。"
      },
      {
        name: "名古屋市立大学大学院 人間文化研究科",
        industry: "教育・研究",
        location: "愛知県名古屋市",
        description: "社会学・心理学・メディア研究など、人間文化を横断的に研究する大学院。地域社会との連携にも注力。"
      }
    ]



  },

  "大学院 情報学専攻": {
    就職: [
      {
        name: "アイ・エス・ビー（ISB）",
        industry: "IT・通信",
        location: "東京都品川区",
        employees: 1200,
        salary: 680,
        description: "独立系ソフトウェア開発企業。組込み・通信・医療系システムに強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrzY"
      },
      {
        name: "アシスト",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 1100,
        salary: 750,
        description: "Oracle製品などの導入支援を行う独立系ソフトウェア販売会社。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000HhTz"
      },
      {
        name: "アピリッツ",
        industry: "IT・通信",
        location: "東京都渋谷区",
        employees: 500,
        salary: 650,
        description: "Webサービス開発やゲーム運営、DX支援を行うIT企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000VI3XR"
      },
      {
        name: "アビームコンサルティング",
        industry: "コンサル・IT",
        location: "東京都千代田区",
        employees: 7000,
        salary: 900,
        description: "日本発の総合コンサルティングファーム。SAP導入や経営改革支援に強み。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G0Zf"
      },
      {
        name: "伊藤忠テクノソリューションズ（CTC）",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 9500,
        salary: 950,
        description: "伊藤忠商事グループのSIer。クラウド・インフラ構築など大規模案件に強い。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Fr7B"
      },
      {
        name: "内田洋行",
        industry: "メーカー・IT・商社",
        location: "東京都中央区",
        employees: 1600,
        salary: 720,
        description: "教育ICT・オフィス家具・情報システムの3分野を展開する総合メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrhN"
      },
      {
        name: "ADKホールディングス",
        industry: "広告・メディア",
        location: "東京都港区",
        employees: 1500,
        salary: 850,
        description: "大手広告代理店。デジタル広告やPR戦略を中心に幅広いプロモーションを展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001IM984"
      },
      {
        name: "NTTデータ",
        industry: "IT・通信",
        location: "東京都江東区",
        employees: 19000,
        salary: 850,
        description: "国内最大級のSIer。官公庁・金融・社会インフラの基幹システムを構築。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frwt"
      },
      {
        name: "NTTドコモ",
        industry: "通信",
        location: "東京都千代田区",
        employees: 8000,
        salary: 850,
        description: "日本最大の携帯キャリア。5G通信やデジタルサービス事業にも注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frvy"
      },
      {
        name: "エヌ・ティ・ティ・データ先端技術",
        industry: "IT・通信",
        location: "東京都中央区",
        employees: 1200,
        salary: 780,
        description: "NTTデータグループの技術専門会社。クラウド・セキュリティ・AI領域に特化。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002Wx5O"
      },
      {
        name: "遠州鉄道",
        industry: "運輸・サービス",
        location: "静岡県浜松市",
        employees: 1100,
        salary: 550,
        description: "鉄道・バス・不動産などを展開する浜松の地域総合企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G0ll"
      },
      {
        name: "クラウドエース",
        industry: "IT・通信",
        location: "東京都千代田区",
        employees: 300,
        salary: 700,
        description: "Google Cloud認定パートナー。クラウド導入支援やAI分析を提供。",
        url:"https://www.openwork.jp/company.php?m_id=a0C10000013u2tp"
      },
      {
        name: "鈴与",
        industry: "物流・商社",
        location: "静岡県静岡市",
        employees: 7000,
        salary: 670,
        description: "静岡発の総合物流企業。港湾・倉庫・貿易など幅広い事業を展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G1P7"
      },
      {
        name: "セコム",
        industry: "サービス・セキュリティ",
        location: "東京都渋谷区",
        employees: 16000,
        salary: 720,
        description: "日本最大の警備会社。防犯システムや医療・介護サービスも展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frzv"
      },
      {
        name: "セイコーエプソン",
        industry: "メーカー（精密機器）",
        location: "長野県諏訪市",
        employees: 12000,
        salary: 740,
        description: "プリンターやプロジェクター、半導体などを製造する電子機器メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrQ1"
      },
      {
        name: "中電シーティーアイ",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 1500,
        salary: 700,
        description: "中部電力グループの情報子会社。電力・エネルギー関連のシステム開発を担う。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000G1be"
      },
      {
        name: "デンソー",
        industry: "メーカー（自動車部品）",
        location: "愛知県刈谷市",
        employees: 46000,
        salary: 820,
        description: "トヨタグループの主要部品メーカー。自動運転・電動化技術で世界をリード。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrSO"
      },
      {
        name: "デンソーテクノ",
        industry: "IT・通信・製造",
        location: "愛知県刈谷市",
        employees: 4000,
        salary: 700,
        description: "デンソーグループの技術開発会社。設計・ソフト・評価開発を担当。",
        url:"https://www.openwork.jp/company.php?m_id=a09100000034Hk0"
      },
      {
        name: "東海旅客鉄道（JR東海）",
        industry: "運輸",
        location: "愛知県名古屋市",
        employees: 18000,
        salary: 830,
        description: "新幹線を中心に運営する鉄道会社。リニア中央新幹線計画を推進。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frta"
      },
      {
        name: "東芝ホームテクノ",
        industry: "メーカー（家電）",
        location: "大阪府大阪市",
        employees: 700,
        salary: 650,
        description: "東芝グループの家電メーカー。冷蔵庫・洗濯機などの製造・販売を行う。",
        url:"https://www.openwork.jp/company.php?m_id=a0C10000011DLl6"
      },
      {
        name: "トヨタ自動車",
        industry: "メーカー（自動車）",
        location: "愛知県豊田市",
        employees: 74000,
        salary: 850,
        description: "世界最大級の自動車メーカー。電動化・自動運転技術の開発に注力。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrTr"
      },
      {
        name: "豊田自動織機",
        industry: "メーカー（機械・自動車）",
        location: "愛知県刈谷市",
        employees: 16000,
        salary: 800,
        description: "トヨタグループの源流企業。フォークリフトや自動車部品を製造。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrI3"
      },
      {
        name: "豊田自動織機ITソリューションズ",
        industry: "IT・通信",
        location: "愛知県刈谷市",
        employees: 900,
        salary: 680,
        description: "豊田自動織機グループのIT中核企業。製造・物流分野のDXを支援。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000mXAyu"
      },
      {
        name: "トヨタシステムズ",
        industry: "IT・通信",
        location: "愛知県名古屋市",
        employees: 3300,
        salary: 720,
        description: "トヨタグループの情報システム中核企業。生産・開発・物流のIT化を推進。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000SH9aE"
      },
      {
        name: "NECソリューションイノベータ",
        industry: "IT・通信",
        location: "東京都江東区",
        employees: 12000,
        salary: 730,
        description: "NECグループの中核SIer。公共・社会インフラ向けシステム開発が中心。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000000XyofD"
      },
      {
        name: "日本電気（NEC）",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 20000,
        salary: 780,
        description: "通信・AI・社会インフラシステムを手がける国内大手総合電機メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrPk"
      },
      {
        name: "日本ガイシ",
        industry: "メーカー（素材）",
        location: "愛知県名古屋市",
        employees: 4200,
        salary: 770,
        description: "セラミックス技術を軸に自動車・電子・エネルギー分野に展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrCF"
      },
      {
        name: "パナソニック",
        industry: "メーカー（電機）",
        location: "大阪府門真市",
        employees: 60000,
        salary: 780,
        description: "家電・住宅・車載部品など幅広い事業を持つ総合電機メーカー。",
        url:""
      },
      {
        name: "パナソニックITS",
        industry: "IT・通信",
        location: "大阪府門真市",
        employees: 1200,
        salary: 700,
        description: "パナソニックグループのIT関連会社。車載・通信分野のシステム開発を担う。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000002nayB"
      },
      {
        name: "日立製作所",
        industry: "メーカー・IT・インフラ",
        location: "東京都千代田区",
        employees: 29000,
        salary: 850,
        description: "社会インフラからITまで幅広い事業を展開する総合電機メーカー。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrN0"
      },
      {
        name: "日立ハイテク",
        industry: "メーカー（分析・医療機器）",
        location: "東京都港区",
        employees: 5000,
        salary: 800,
        description: "分析装置や医用機器を手掛ける日立グループ会社。海外展開も積極的。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000Frh6"
      },
      {
        name: "富士通",
        industry: "IT・通信",
        location: "東京都港区",
        employees: 30000,
        salary: 820,
        description: "国内最大手のICT企業。システム開発からクラウド・AI・通信まで幅広く展開。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrPl"
      },
      {
        name: "本田技研工業（Honda）",
        industry: "メーカー（自動車・二輪）",
        location: "東京都港区",
        employees: 36000,
        salary: 820,
        description: "二輪・四輪・航空機などを展開する世界的モビリティ企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0910000000FrWI"
      },
      {
        name: "LINEヤフー",
        industry: "IT・通信・メディア",
        location: "東京都千代田区",
        employees: 20000,
        salary: 850,
        description: "LINEとYahoo! JAPANが統合した国内最大級のデジタルプラットフォーム企業。",
        url:"https://www.openwork.jp/company.php?m_id=a0C1000001Q9zsq"
      }
    ],

    進学: [
      {
        name: "静岡大学大学院 情報学研究科",
        industry: "教育・研究",
        location: "静岡県浜松市",
        description: "情報学・社会情報学・データサイエンスなどの分野で高度な専門研究を行う。地域課題と連携した研究も盛ん。"
      },

    ]
  }
}

// === 学科リスト ===
const departments = [
  "情報科学科",
  "行動情報学科",
  "情報社会学科",
  "大学院 情報学専攻"
];

// === 円グラフデータ ===
const industryStats = {
  "情報科学科": [
    { name: "就職", value: 41 },
    { name: "進学", value: 58 },
    { name: "その他", value: 1 }
  ],
  "行動情報学科": [
    { name: "就職", value: 52 },
    { name: "進学", value: 45 },
    { name: "その他", value: 3 }
  ],
  "情報社会学科": [
    { name: "就職", value: 84 },
    { name: "進学", value: 10 },
    { name: "その他", value: 4 }
  ],
  "大学院 情報学専攻": [
    { name: "就職", value: 70 },
    { name: "進学", value: 30 },
    { name: "その他", value: 0 }
  ]
};

const colors = ["#00FFFF", "#38BDF8", "#8B5CF6"];

// === 背景パーティクル ===
function useParticles(count = 30) {
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const temp = Array.from({ length: count }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5
    }));
    setParticles(temp);
  }, [count]);
  return particles;
}

// === メインコンポーネント ===
export default function ShizudaiCareerMap() {
  const [selectedDept, setSelectedDept] = useState("情報科学科");
  const [selectedType, setSelectedType] = useState("就職"); // ← NEW
  const [selectedCompany, setSelectedCompany] = useState(null);
  const particles = useParticles(40);
  const data = companyData[selectedDept]?.[selectedType] || [];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#030712] text-[#E0F2FE] font-futuristic">
      {/* 背景グリッド */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,#00ffff20_1px,transparent_1px),linear-gradient(-45deg,#00ffff15_1px,transparent_1px)] bg-[size:80px_80px] animate-gridmove"></div>

      {/* 背景パーティクル */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-cyan-400/30 blur-[2px]"
          style={{
            width: p.size,
            height: p.size,
            top: `${p.y}%`,
            left: `${p.x}%`
          }}
          animate={{ y: ["0%", "-10%", "0%"], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 6 + p.delay, repeat: Infinity, delay: p.delay }}
        />
      ))}

      {/* タイトル */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 pt-16 text-center text-5xl font-futuristic text-cyan-300 drop-shadow-[0_0_12px_#00FFFF]"
      >
        静大キャリアマップ
      </motion.h1>
      <p className="text-center text-cyan-400 mb-10 tracking-widest">
        ― NEON DATA GATE ―
      </p>

      {/* 学科ボタン */}
      <div className="relative z-10 flex justify-start sm:justify-center gap-2 sm:gap-3 mb-6 overflow-x-auto whitespace-nowrap px-2 no-scrollbar">

        {departments.map((dept) => (
          <motion.button
            key={dept}
            whileHover={{ scale: 1.1 }}
            onClick={() => setSelectedDept(dept)}
            className={`px-5 py-2 rounded-full border transition-all duration-300 ${selectedDept === dept
              ? "border-cyan-400 bg-cyan-400/20 text-cyan-300 shadow-neon"
              : "border-white/10 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50"
              }`}
          >
            {dept}
          </motion.button>
        ))}
      </div>

      {/* 就職／進学ボタン */}
      <div className="relative z-10 flex justify-center gap-6 mb-12">
        {["就職", "進学"].map((type) => (
          <motion.button
            key={type}
            whileHover={{ scale: 1.1 }}
            onClick={() => setSelectedType(type)}
            className={`px-6 py-2 rounded-full border text-lg transition-all duration-300 ${selectedType === type
              ? "border-cyan-400 bg-cyan-400/20 text-cyan-300 shadow-neon"
              : "border-white/10 text-gray-300 hover:text-cyan-300 hover:border-cyan-400/50"
              }`}
          >
            {type}
          </motion.button>
        ))}
      </div>

      {/* 円グラフ */}
      <motion.div
        initial={{ opacity: 0, rotate: -20 }}
        whileInView={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 1 }}
        className="max-w-md mx-auto mb-16"
      >
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={industryStats[selectedDept]}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={65}
              stroke="#00FFFF"
              strokeWidth={2}
              label={({ name, value }) => `${name} ${value}%`}
              labelLine={false}
            >
              {industryStats[selectedDept].map((entry, index) => (
                <Cell key={index} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(10, 20, 40, 0.9)",
                border: "1px solid #00FFFF",
                borderRadius: "8px",
                boxShadow: "0 0 12px rgba(0, 255, 255, 0.4)"
              }}
              itemStyle={{
                color: "#00FFFF",             // ← 蛍光シアン
                textShadow: "0 0 8px #00FFFF" // ← 光る感じ
              }}
              labelStyle={{
                color: "#38BDF8",             // ラベル（上の部分）
                textShadow: "0 0 6px #38BDF8"
              }}
            />

            
          </PieChart>
        </ResponsiveContainer>
      </motion.div>

      {/* カード：グリッドレイアウト */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 px-4 sm:px-8 pb-24 max-w-[1200px] mx-auto">

        {data.map((c, i) => (
          <motion.div
            key={c.name}
            className="p-5 rounded-xl border border-cyan-400/20
                 bg-gradient-to-b from-[#0f172a]/80 to-[#1e293b]/70 backdrop-blur-md cursor-pointer
                 hover:shadow-[0_0_24px_rgba(0,255,255,0.4)] transition-all duration-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.03 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            onClick={() => setSelectedCompany(c)}
          >
            <h3 className="text-lg font-semibold text-cyan-300 mb-2">{c.name}</h3>
            <p className="text-sm text-gray-300 mb-1">業界：{c.industry}</p>
            <p className="text-sm text-gray-400 mb-1">所在地：{c.location}</p>
            {selectedType === "就職" && (
              <>
                <p className="text-sm text-gray-400 mb-1">従業員数：約{c.employees}名</p>
                <p className="text-sm text-gray-400 mb-2">平均年収：約{c.salary}万円</p>
              </>
            )}
            <p className="text-gray-400 text-sm line-clamp-3">{c.description}</p>
          </motion.div>
        ))}
      </div>



      {/* 詳細モーダル */}
            {/* 詳細モーダル */}
      <AnimatePresence>
        {selectedCompany && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-[#0a1122] border border-cyan-400/50 rounded-xl p-8 max-w-md text-center shadow-[0_0_30px_rgba(0,255,255,0.4)]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <h2 className="text-2xl font-bold text-cyan-300 mb-2">
                {selectedCompany.name}
              </h2>
              <p className="text-sm text-gray-300 mb-1">
                業界：{selectedCompany.industry}
              </p>
              <p className="text-sm text-gray-400 mb-1">
                所在地：{selectedCompany.location}
              </p>
              {selectedType === "就職" && (
                <>
                  <p className="text-sm text-gray-400 mb-1">
                    従業員数：約{selectedCompany.employees}名
                  </p>
                  <p className="text-sm text-gray-400 mb-3">
                    平均年収：約{selectedCompany.salary}万円
                  </p>
                </>
              )}
              <p className="text-gray-300 mb-6">{selectedCompany.description}</p>

              {/* 🌐 OpenWorkボタン */}
              {selectedCompany.url && (
                <a
                  href={selectedCompany.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mb-4 px-5 py-2 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-lg text-black font-semibold hover:opacity-90 transition"
                >
                  🔗 OpenWorkで見る
                </a>
              )}

              {/* 閉じるボタン */}
              <button
                onClick={() => setSelectedCompany(null)}
                className="block mx-auto px-5 py-2 bg-cyan-500/20 border border-cyan-400 rounded-lg hover:bg-cyan-500/40 text-cyan-300 transition"
              >
                閉じる
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
