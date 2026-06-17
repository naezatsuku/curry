// ナンに合うカレー100選のデータ。
// 画像は後から差し込む想定で、各カレーには image フィールドを持たせている（現状は未設定）。
// 画像を追加するときは public/curries/ などに置き、image に "/curries/butter-chicken.jpg" のように指定する。

export type Curry = {
  name: string;
  desc: string;
  spice: 1 | 2 | 3 | 4 | 5; // 辛さレベル 🌶 1〜5
  tags: string[];
  image?: string; // 後から設定する画像パス
};

export type Category = {
  id: string;
  emoji: string;
  title: string;
  intro: string;
  curries: Curry[];
};

export const categories: Category[] = [
  {
    id: "chicken",
    emoji: "🐔",
    title: "チキンベース",
    intro: "鶏肉の旨味と濃厚なソースが、ナンの生地にしっかりと絡みます。",
    curries: [
      { name: "バターチキンカレー", desc: "トマトとバターのコクがナンの甘みと最高にマッチする王道。", spice: 2, tags: ["北インド", "濃厚", "定番"], image: "https://www.recipetineats.com/tachyon/2015/07/Butter-Chicken_5.jpg" },
      { name: "チキンコルマ", desc: "ナッツペーストと生クリームを使った、リッチで白いマイルドカレー。", spice: 1, tags: ["マイルド", "ナッツ", "クリーミー"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/08/chicken-korma.jpg" },
      { name: "チキンティッカマサラ", desc: "焼き上げたチキンを濃厚なトマトソースで煮込んだイギリス発祥の味。", spice: 3, tags: ["イギリス発祥", "トマト", "定番"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/chicken-tikka-masala-recipe.jpg" },
      { name: "サグチキン（ホウレン草チキン）", desc: "ホウレン草ペーストの深いコクがナンの風味を引き立てる。", spice: 2, tags: ["ホウレン草", "濃厚"], image: "https://khinskitchen.com/wp-content/uploads/2023/04/chicken-saag-01.jpg" },
      { name: "チキンムグライ", desc: "卵黄やナッツを使った、極めて濃厚でリッチな味わいの宮廷カレー。", spice: 2, tags: ["宮廷", "リッチ", "濃厚"], image: "https://www.ruchiskitchen.com/wp-content/uploads/2021/09/Mughlai-chicken-recipe-9.jpg" },
      { name: "チキンマカニ", desc: "バターチキンの原型とも言われる、トマトとバターをふんだんに使った一品。", spice: 2, tags: ["バター", "濃厚", "定番"], image: "https://myfoodstory.com/wp-content/uploads/2020/04/Butter-Chicken-3.jpg" },
      { name: "ココナッツチキンカレー", desc: "ココナッツミルクのまろやかさがナンのもちもち感と相性抜群。", spice: 2, tags: ["ココナッツ", "まろやか", "南インド"], image: "https://www.recipetineats.com/tachyon/2026/04/Coconut-chicken-curry-quick-easy_7.jpg" },
      { name: "チキンチェティナード", desc: "南インドのスパイスを効かせつつ、とろみを持たせた濃厚カレー。", spice: 4, tags: ["南インド", "スパイシー", "濃厚"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2013/01/chicken-chettinad.jpg" },
      { name: "チキンハイデラバディ", desc: "ヨーグルトとミント、フライドオニオンをベースにした奥深いソース。", spice: 3, tags: ["ハイデラバード", "ヨーグルト"], image: "https://khinskitchen.com/wp-content/uploads/2022/05/Hyderabadi-chicken-05.jpg" },
      { name: "ホワイトチキンカレー", desc: "スパイスを抑え、生クリームとカシューナッツで仕上げた純白のカレー。", spice: 1, tags: ["マイルド", "純白", "クリーミー"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/10/malai-chicken.jpg" },
      { name: "チキンドピアザ", desc: "玉ねぎを「2つの状態（ペーストと具）」で使う、甘みとコクのあるカレー。", spice: 3, tags: ["玉ねぎ", "甘み", "コク"], image: "https://sinfullyspicy.com/wp-content/uploads/2023/05/1200-by-1200-images-1.jpg" },
      { name: "チキンパティアラ", desc: "卵焼きで包んだり、卵液を混ぜて仕上げるマイルドな北インドカレー。", spice: 2, tags: ["卵", "マイルド", "北インド"], image: "https://myheartbeets.com/wp-content/uploads/2020/01/instant-pot-punjabi-chicken-patiala.jpg" },
      { name: "チキンパサンダ", desc: "ヨーグルトやナッツでマリネした鶏肉を煮込む、濃厚で酸味のある仕上がり。", spice: 2, tags: ["ヨーグルト", "ナッツ", "濃厚"], image: "https://www.kitchensanctuary.com/wp-content/uploads/2021/03/Chicken-Pasanda-tall-FS-38.webp" },
      { name: "カシューナッツチキンカレー", desc: "カシューナッツを贅沢にペーストにしてとろみをつけた一品。", spice: 2, tags: ["カシューナッツ", "濃厚", "まろやか"], image: "https://thewanderlustkitchen.com/wp-content/uploads/2015/05/Cashew-Chicken-Curry-Recipe-Redo-17.jpg" },
      { name: "チキンアフガニ", desc: "クリーム、マヨネーズ、スパイスに漬け込んだチキンのまろやかなカレー。", spice: 1, tags: ["まろやか", "クリーム"] },
      { name: "チキンラバーダール", desc: "トマトとオニオンのソースに、チーズやクリームをたっぷり加えた濃厚系。", spice: 2, tags: ["チーズ", "クリーム", "濃厚"], image: "https://greatcurryrecipes.net/wp-content/uploads/2020/11/lab12.jpg" },
      { name: "タンドリーチキンカレー", desc: "香ばしく焼いたタンドリーチキンを、ドロッとしたルーに絡めたもの。", spice: 3, tags: ["タンドリー", "香ばしい"] },
      { name: "チキンジャルフレジ", desc: "ピーマンや玉ねぎを炒め、セミドライに仕上げたスパイシーカレー。", spice: 4, tags: ["スパイシー", "セミドライ", "野菜"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/11/chicken-jalfrezi.jpg" },
      { name: "チキンブーナ", desc: "水分を極限まで飛ばし、スパイスと肉の旨味を凝縮させた濃厚カレー。", spice: 4, tags: ["ドライ", "濃厚", "スパイシー"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/chicken-bhuna-masala.jpg" },
      { name: "チーズチキンマサラ", desc: "チキンカレーに、とろけるチーズをたっぷり溶かし込んだ一品。", spice: 3, tags: ["チーズ", "濃厚", "定番"] },
    ],
  },
  {
    id: "redmeat",
    emoji: "🐑",
    title: "マトン・ラム・ビーフ・ポーク",
    intro: "濃厚な肉の脂身や旨味が、厚みのあるナンをがっしりと受け止めます。",
    curries: [
      { name: "マトンコルマ", desc: "羊肉の強い旨味をナッツと生クリームで包み込んだ濃厚カレー。", spice: 2, tags: ["マトン", "ナッツ", "濃厚"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2018/05/mutton-korma-goat-korma-recipe.jpg" },
      { name: "ロガンジョシュ", desc: "カシミール地方の代表格。ヨーグルトとスパイスで煮込んだ赤いマトンカレー。", spice: 3, tags: ["カシミール", "ヨーグルト", "定番"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/rogan-josh.jpg" },
      { name: "マトンサグ", desc: "ホウレン草ペーストと羊肉の組み合わせ。ナンの甘みと相性抜群。", spice: 2, tags: ["マトン", "ホウレン草"], image: "https://www.whiskaffair.com/wp-content/uploads/2014/12/Saag-Gosht-2-1.jpg" },
      { name: "マトンラーラ", desc: "マトン塊肉とマトンのひき肉をダブルで煮込んだ、肉の旨味が強烈な一品。", spice: 4, tags: ["マトン", "肉の旨味", "濃厚"], image: "https://www.whiskaffair.com/wp-content/uploads/2020/07/Mutton-Rara-2-2.jpg" },
      { name: "マトンブーナ", desc: "汁気を極限まで減らし、スパイスと羊肉の旨味を凝縮させたドライカレー。", spice: 4, tags: ["ドライ", "マトン", "濃厚"], image: "https://www.whiskaffair.com/wp-content/uploads/2022/04/Bhuna-Gosht-2-2.jpg" },
      { name: "マトンラバーダール", desc: "トマトオニオンソースにクリームを加えた、甘みとコクのあるマトンカレー。", spice: 2, tags: ["クリーム", "甘み", "濃厚"], image: "https://www.foodfusion.com/wp-content/uploads/2022/06/Gosht-lababdar-REcipe-by-Food-fusion-2.jpg" },
      { name: "マトンマサラ", desc: "トマトと玉ねぎのベースにスパイスをガツンと効かせた、とろみのある定番。", spice: 4, tags: ["スパイシー", "トマト", "定番"], image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2016/05/mutton-curry-1.jpg" },
      { name: "ビーフマサラ", desc: "じっくり煮込んだ牛肉と、濃厚なドロッとしたグレイビーソース。", spice: 3, tags: ["ビーフ", "濃厚", "グレイビー"], image: "https://thefamilyfoodkitchen.com/wp-content/uploads/2023/05/Beef-Masala-Curry-Facebook.jpg" },
      { name: "ビーフコルマ", desc: "牛肉のコクをカシューナッツペーストでよりマイルドに引き立てた仕上がり。", spice: 2, tags: ["ビーフ", "カシューナッツ", "マイルド"], image: "https://www.islandsmile.org/wp-content/uploads/2020/01/IMG_4607-2.jpg" },
      { name: "ポークマサラ", desc: "豚肉の脂の甘みとスパイシーなとろみソースが、プレーンナンにぴったり。", spice: 3, tags: ["ポーク", "スパイシー", "濃厚"], image: "https://nishkitchen.com/wp-content/uploads/2020/02/Indian-Pork-Curry-1B.jpg" },
      { name: "ビーフサグ", desc: "牛すじやバラ肉をホウレン草ペーストでじっくり煮込んだコク深いカレー。", spice: 2, tags: ["ビーフ", "ホウレン草", "コク深い"], image: "https://www.daringgourmet.com/wp-content/uploads/2013/11/Saag-Gosht-6-sm-lighter1.jpg" },
      { name: "ポークサグ", desc: "豚肉の旨味とホウレン草が絶妙に絡み合う濃厚なグレイビー。", spice: 2, tags: ["ポーク", "ホウレン草", "濃厚"], image: "https://twosleevers.com/wp-content/uploads/2017/03/Sag-Pork-Sideways-900x680-1.jpg" },
      { name: "マトンドピアザ", desc: "大量の玉ねぎの甘みがマトン特有の風味を和らげ、ナンに合う味わいに。", spice: 3, tags: ["マトン", "玉ねぎ", "甘み"], image: "https://diningwithayesha.com/wp-content/uploads/2026/01/Mutton-Do-Pyaza-2-1024x667.avif" },
      { name: "ビーフドピアザ", desc: "とろとろに溶けた玉ねぎと角切り玉ねぎが牛肉に絡む濃厚カレー。", spice: 3, tags: ["ビーフ", "玉ねぎ", "濃厚"], image: "https://www.krumpli.co.uk/wp-content/uploads/2020/08/Beef-Dopiaza-Curry-3.jpg" },
      { name: "マトンパサンダ", desc: "薄切りのマトンをナッツやクリーム、ヨーグルトで煮込んだ贅沢な宮廷料理。", spice: 2, tags: ["宮廷", "ナッツ", "クリーム"], image: "https://khinskitchen.com/wp-content/uploads/2023/12/lamb-pasanda-03.jpg" },
      { name: "ポークコルマ", desc: "ココナッツやナッツのペーストで豚肉を煮込んだ、まろやかで甘みのある味。", spice: 2, tags: ["ポーク", "ココナッツ", "まろやか"], image: "https://latashaskitchen.com/wp-content/uploads/2019/07/AdobeStock_106798394_Coconut-Pork-Korma_500k.jpg" },
      { name: "ビーフラバーダール", desc: "チーズと生クリームをふんだんに使ったリッチなグレイビーのビーフカレー。", spice: 2, tags: ["チーズ", "クリーム", "濃厚"], image: "https://greatcurryrecipes.net/wp-content/uploads/2020/11/lab13.jpg" },
      { name: "マトンペッパーフライ", desc: "ドライに仕上げたマトンに黒胡椒をガツンと効かせ、ナンで包んで食べる一品。", spice: 5, tags: ["黒胡椒", "ドライ", "激辛"], image: "https://sinfullyspicy.com/wp-content/uploads/2024/09/1200-by-1200-images-1.jpg" },
      { name: "ポークビンダルー（濃厚アレンジ）", desc: "本来は酸味が強いが、トマトや玉ねぎを増やしてとろみを出したもの。", spice: 4, tags: ["ゴア", "酸味", "スパイシー"], image: "https://www.krumpli.co.uk/wp-content/uploads/2025/08/Pork-Vindaloo-1-1200.jpg" },
      { name: "ビーフニハリ", desc: "骨付き牛肉を小麦粉などでとろみをつけながら長時間煮込んだ、濃厚なスープカレー。", spice: 3, tags: ["長時間煮込み", "濃厚", "スープ"], image: "https://greatcurryrecipes.net/wp-content/uploads/2022/11/niharibeef3.jpg" },
    ],
  },
  {
    id: "keema",
    emoji: "🍖",
    title: "キーマ（ひき肉）ベース",
    intro: "ひき肉の粒がナンの表面の凹凸に引っかかり、一口ごとの満足感が高まります。",
    curries: [
      { name: "チキンキーマカレー", desc: "鶏ひき肉の旨味が凝縮された、ナンに絡みやすい定番キーマ。", spice: 3, tags: ["鶏", "キーマ", "定番"] },
      { name: "マトンキーマカレー", desc: "羊肉の力強い風味がスパイスと合わさり、ナンが無限に進む味わい。", spice: 4, tags: ["マトン", "キーマ", "スパイシー"] },
      { name: "ビーフキーマカレー", desc: "牛ひき肉の濃厚な脂の旨味をドロっとしたソースに仕上げたもの。", spice: 3, tags: ["ビーフ", "キーマ", "濃厚"] },
      { name: "ポークキーマカレー", desc: "豚ひき肉の甘みがある脂が、ナンの小麦の甘みとベストマッチ。", spice: 3, tags: ["ポーク", "キーマ", "甘み"] },
      { name: "キーママサラ", desc: "水分を少なめにし、スパイスと肉の風味を最大限に高めたドライキーマ。", spice: 4, tags: ["ドライ", "スパイシー", "濃厚"] },
      { name: "サグキーマ", desc: "ホウレン草ペーストにひき肉を混ぜ込んだ、極めて濃厚な緑のキーマ。", spice: 2, tags: ["ホウレン草", "キーマ", "濃厚"] },
      { name: "キーマエッグ（アンダキーマ）", desc: "キーマカレーにゆで卵やスクランブルエッグを合わせたマイルドな味。", spice: 2, tags: ["卵", "キーマ", "マイルド"] },
      { name: "キーママタル", desc: "ひき肉とグリーンピースの定番コンビ。ナンにのせて食べやすい。", spice: 3, tags: ["グリーンピース", "キーマ", "定番"] },
      { name: "キーマチーズマサラ", desc: "キーマカレーにとろけるチーズをこれでもかと混ぜ込んだ、ナン専用級の相性。", spice: 3, tags: ["チーズ", "キーマ", "濃厚"] },
      { name: "ナッツキーマカレー", desc: "カシューナッツやアーモンドの粉末を混ぜ込み、コクを極限まで高めたキーマ。", spice: 2, tags: ["ナッツ", "キーマ", "コク"] },
      { name: "トマトキーマカレー", desc: "トマト缶の濃厚な酸味と旨味をベースにした、バターチキン風のキーマ。", spice: 3, tags: ["トマト", "キーマ", "バター風"] },
      { name: "ナスキーマカレー", desc: "油を吸ってとろとろになったナスとひき肉が、ナンに最高に絡みます。", spice: 3, tags: ["ナス", "キーマ", "とろとろ"] },
      { name: "キーマドピアザ", desc: "粗みじん切りの玉ねぎを大量に加え、シャキシャキ感と甘みを出したキーマ。", spice: 3, tags: ["玉ねぎ", "キーマ", "甘み"] },
      { name: "ココナッツキーマカレー", desc: "ココナッツミルクで煮込んだ、南国風でまろやかなひき肉カレー。", spice: 2, tags: ["ココナッツ", "キーマ", "まろやか"] },
      { name: "キーマコルマ", desc: "ひき肉をナッツペーストと生クリームでリッチに仕上げた白いキーマ。", spice: 2, tags: ["ナッツ", "クリーム", "白"] },
    ],
  },
  {
    id: "veg",
    emoji: "🥦",
    title: "野菜・豆・チーズ（ベジタブル）",
    intro: "インドのベジタリアン料理は濃厚なメニューが多く、ナンとの相性が抜群です。",
    curries: [
      { name: "パニールマッカニ", desc: "インドのチーズ（パニール）をバターチキン風の濃厚トマトソースで煮込んだ一品。", spice: 2, tags: ["パニール", "トマト", "濃厚"] },
      { name: "サグパニール", desc: "ホウレン草ペーストとサイコロ状のパニールチーズが織りなす、ナン料理の最高峰。", spice: 2, tags: ["ホウレン草", "パニール", "定番"] },
      { name: "マタルパニール", desc: "グリーンピースとパニールチーズの、コクのあるトマトベースカレー。", spice: 2, tags: ["グリーンピース", "パニール", "トマト"] },
      { name: "カダイパニール", desc: "カダイ（インドの鍋）で作る、ピーマンや玉ねぎが入ったスパイシーな濃厚チーズカレー。", spice: 4, tags: ["パニール", "スパイシー", "野菜"] },
      { name: "シャヒパニール", desc: "ナッツ、クリーム、ヨーグルトを使った、王族向けの極めて甘みとコクのあるチーズカレー。", spice: 1, tags: ["宮廷", "クリーム", "甘み"] },
      { name: "ダールマッカニ", desc: "黒インゲン豆をバターと生クリームで一晩中煮込んだ、究極にクリーミーな豆カレー。", spice: 2, tags: ["黒豆", "バター", "クリーミー"] },
      { name: "アルーゴビ", desc: "ジャガイモ（アルー）とカリフラワー（ゴビ）をスパイスで炒め煮にしたドライカレー。", spice: 3, tags: ["ジャガイモ", "カリフラワー", "ドライ"] },
      { name: "アルーマタル", desc: "ジャガイモとグリーンピースの、とろみのあるマイルドなカレー。", spice: 2, tags: ["ジャガイモ", "グリーンピース", "マイルド"] },
      { name: "アルーサグ", desc: "ホウレン草ペーストに、ホクホクのジャガイモを合わせた濃厚ベジカレー。", spice: 2, tags: ["ジャガイモ", "ホウレン草", "濃厚"] },
      { name: "マッシュルームマサラ", desc: "マッシュルームの旨味を濃厚なトマト・オニオンソースに閉じ込めたもの。", spice: 3, tags: ["マッシュルーム", "トマト", "濃厚"] },
      { name: "コーンマサラ", desc: "トウモロコシの甘みと濃厚なスパイスソースが、ナンの生地によく合います。", spice: 2, tags: ["コーン", "甘み", "濃厚"] },
      { name: "カシューナッツマサラ（カジュマサラ）", desc: "ローストしたカシューナッツを贅沢にゴロゴロ入れた超濃厚カレー。", spice: 2, tags: ["カシューナッツ", "濃厚", "リッチ"] },
      { name: "ミックスベジタブルコルマ", desc: "ニンジン、インゲン、ポテトなどをナッツクリームで煮込んだマイルドカレー。", spice: 2, tags: ["野菜", "ナッツ", "マイルド"] },
      { name: "ナヴラタンコルマ", desc: "「9つの宝石」を意味する、野菜、ナッツ、フルーツを入れた甘口の最高級カレー。", spice: 1, tags: ["甘口", "野菜", "フルーツ"] },
      { name: "バインガンバルタ", desc: "焼きナスをペースト状にし、スパイスと炒めた、ナンに塗って食べるカレー。", spice: 3, tags: ["焼きナス", "スモーキー", "ペースト"] },
      { name: "アルーバインガン", desc: "ジャガイモとナスの組み合わせ。油のコクがナンにしっかり絡みます。", spice: 3, tags: ["ジャガイモ", "ナス", "コク"] },
      { name: "チャナマサラ", desc: "ひよこ豆をトマトとスパイスでホクホクに煮込んだ、北インドの定番カレー。", spice: 3, tags: ["ひよこ豆", "トマト", "定番"] },
      { name: "ダールタドカ", desc: "レンズ豆のカレーに、最後にスパイスと油（ギー）をジューッと回しかけた香ばしい一品。", spice: 2, tags: ["レンズ豆", "ギー", "香ばしい"] },
      { name: "パンプキンマサラ", desc: "カボチャのペーストをベースにした、甘みが強くクリーミーなベジカレー。", spice: 1, tags: ["カボチャ", "甘み", "クリーミー"] },
      { name: "サグマッシュルーム", desc: "ホウレン草ペーストとマッシュルームの、キノコの旨味が効いた緑のカレー。", spice: 2, tags: ["ホウレン草", "マッシュルーム"] },
      { name: "パニールブルジ", desc: "パニールチーズを細かく砕き、スパイスと炒めたドライな卵焼き風カレー。", spice: 3, tags: ["パニール", "ドライ", "スパイシー"] },
      { name: "ベジタブルジャルフレジ", desc: "千切り野菜をスパイシーに炒め、セミドライに仕上げた具だくさんカレー。", spice: 4, tags: ["野菜", "スパイシー", "セミドライ"] },
      { name: "マタルマッシュルーム", desc: "グリーンピースとマッシュルームの、コク深いブラウンソースカレー。", spice: 3, tags: ["グリーンピース", "マッシュルーム", "ブラウンソース"] },
      { name: "チャナサグ", desc: "ひよこ豆を濃厚なホウレン草ペーストで煮込んだ、栄養満点の組み合わせ。", spice: 2, tags: ["ひよこ豆", "ホウレン草", "栄養満点"] },
      { name: "オクラマサラ（ブリンディマサラ）", desc: "オクラのネバネバ感がソースにとろみを加え、ナンへの絡みつきが抜群。", spice: 3, tags: ["オクラ", "とろみ", "南インド"] },
    ],
  },
  {
    id: "seafood",
    emoji: "🦐",
    title: "シーフードベース",
    intro: "ココナッツや生クリームをベースにすることで、シーフードの旨味がナンに合う濃厚ソースに変わります。",
    curries: [
      { name: "エビバターマサラ", desc: "ぷりぷりのエビをバターチキン風の濃厚リッチなソースで煮込んだもの。", spice: 2, tags: ["エビ", "バター", "濃厚"] },
      { name: "ココナッツシュリンプカレー", desc: "ココナッツミルクのまろやかさとエビの出汁がナンに染み込む美味しさ。", spice: 2, tags: ["エビ", "ココナッツ", "まろやか"] },
      { name: "エビサグ（シュリンプホウレン草）", desc: "エビの旨味と濃厚なホウレン草グレイビーが合わさった贅沢カレー。", spice: 2, tags: ["エビ", "ホウレン草", "贅沢"] },
      { name: "シーフードコルマ", desc: "アサリ、イカ、エビをカシューナッツペーストと生クリームで煮込んだ白いカレー。", spice: 2, tags: ["シーフード", "ナッツ", "白"] },
      { name: "フィッシュマッカニ", desc: "白身魚のフライを、バターとトマトの濃厚なコク深いルーに絡めたもの。", spice: 2, tags: ["白身魚", "バター", "トマト"] },
      { name: "ホタテバターマサラ", desc: "ホタテの濃厚な貝出汁とバター、トマトソースが織りなす絶品カレー。", spice: 2, tags: ["ホタテ", "バター", "濃厚"] },
      { name: "カニマサラ（クラブマサラ）", desc: "カニの身とカニ味噌の旨味を濃厚なオニオンソースに凝縮させた贅沢仕立て。", spice: 3, tags: ["カニ", "玉ねぎ", "贅沢"] },
      { name: "エビドピアザ", desc: "大量の玉ねぎの甘みとエビのプリプリ感が、ナンのモチモチ感とベストマッチ。", spice: 3, tags: ["エビ", "玉ねぎ", "甘み"] },
      { name: "フィッシュコルマ", desc: "マイルドなナッツソースで白身魚を崩れないよう優しく煮込んだ、上品な味。", spice: 2, tags: ["白身魚", "ナッツ", "上品"] },
      { name: "イカ墨キーマカレー", desc: "イカのひき肉とイカ墨のコクを使い、ドロッと濃厚に仕上げた変わり種。", spice: 3, tags: ["イカ", "イカ墨", "濃厚"] },
    ],
  },
  {
    id: "arrange",
    emoji: "🍛",
    title: "日本の家庭風・欧風・アレンジ系",
    intro: "市販のカレールーを使ったお馴染みのカレーも、少し工夫するだけでナンに驚くほど合います。",
    curries: [
      { name: "濃厚お家ビーフカレー（2日目）", desc: "2日目のとろみが強くなった、コクが凝縮された日本の定番カレー。", spice: 2, tags: ["日本", "ビーフ", "定番"] },
      { name: "欧風チーズカレー", desc: "デミグラスソース仕立てのコク深いカレーに、たっぷりのチーズを溶かしたもの。", spice: 2, tags: ["欧風", "チーズ", "デミグラス"] },
      { name: "牛すじ煮込みカレー", desc: "トロトロになるまで煮込んだ牛すじのコラーゲンで、ルーが濃厚にナンに絡む一品。", spice: 3, tags: ["牛すじ", "煮込み", "濃厚"] },
      { name: "完熟トマトのハチミツチキンカレー", desc: "トマト缶とハチミツを加え、甘みと酸味を際立たせたルーのカレー。", spice: 2, tags: ["トマト", "ハチミツ", "甘み"] },
      { name: "無水チキンカレー", desc: "水を一切使わず、玉ねぎとトマトの水分だけで作った超濃厚なドロドロカレー。", spice: 3, tags: ["無水", "濃厚", "チキン"] },
      { name: "焼きカレー（ナン用グラタン仕立て）", desc: "カレーに卵とチーズをのせてオーブンで焼き、ナンをディップして食べる。", spice: 2, tags: ["焼きカレー", "チーズ", "卵"] },
      { name: "濃厚ポーク角煮カレー", desc: "じっくり煮込んだ大きめの豚角煮と、その脂が溶け込んだ濃厚なカレールー。", spice: 2, tags: ["ポーク", "角煮", "濃厚"] },
      { name: "ドライカレー（和風キーマ）", desc: "甘辛い醤油やみりんで隠し味をつけた、ナンにのせて食べる日本のキーマ。", spice: 3, tags: ["和風", "キーマ", "甘辛"] },
      { name: "バターミルクジャガイモカレー", desc: "カレールーに牛乳とバターを加え、マッシュポテトでとろみをつけたマイルド系。", spice: 1, tags: ["マイルド", "ジャガイモ", "バター"] },
      { name: "マッサマンカレー（濃厚仕立て）", desc: "タイのカレーをベースに、ピーナッツバターを足してドロっと濃厚にしたアレンジ。", spice: 2, tags: ["タイ", "ピーナッツ", "濃厚"] },
    ],
  },
];

export const totalCount = categories.reduce((sum, c) => sum + c.curries.length, 0);
