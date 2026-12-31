import { registeredYears } from "@/constants/player";
import { draftYears } from "@/constants/draft";
import { TEAM } from "@/config/team";

const maxYear = Math.max(...registeredYears);
const maxDraftYear = Math.max(...draftYears);

type NavItem = {
  title: string;
  titleReading: string;
  href: string;
  icon: string;
  description: string;
  descReading: string;
};

const allNavItems: NavItem[] = [
  {
    title: "選手名鑑",
    titleReading: "せんしゅめいかん",
    href: `/player-directory/${maxYear}`,
    icon: "📖",
    description: "名前や背番号で選手を探す",
    descReading: "なまえやせばんごうでせんしゅをさがす",
  },
  {
    title: "背番号計算ドリル",
    titleReading: "せばんごうけいさんどりる",
    href: `/number-drill/${maxYear}`,
    icon: "🖋",
    description: "選手の背番号で、たし算やひき算",
    descReading: "せんしゅのせばんごうで、たしざんやひきざん",
  },
  {
    title: "スタメン作成",
    titleReading: "すためんさくせい",
    href: `/lineup-maker/${maxYear}`,
    icon: "⚾",
    description: "好きな選手で打順を決める",
    descReading: "すきなせんしゅでだじゅんをきめる",
  },
  {
    title: "ユニフォームビュー",
    titleReading: "ゆにふぉーむびゅー",
    href: `/uniform-view/${maxYear}`,
    icon: "👕",
    description: "選手の名前と背番号をユニフォームで見る",
    descReading: "せんしゅのなまえとせばんごうをゆにふぉーむでみる",
  },
  {
    title: "背番号タイマー",
    titleReading: "せばんごうたいまー",
    href: `/number-count/${maxYear}`,
    icon: "🔢",
    description: "選手を見ながら秒数を数える",
    descReading: "せんしゅをみながらびょうすうをかぞえる",
  },
  {
    title: "応援歌",
    titleReading: "おうえんか",
    href: `/cheer-songs/${maxYear}`,
    icon: "🎵",
    description: "選手の応援歌を読む",
    descReading: "せんしゅのおうえんかをよむ",
  },
  {
    title: "ドラフト一覧",
    titleReading: "どらふといちらん",
    href: `/draft/${maxDraftYear}`,
    icon: "📋",
    description: "年度ごとの指名選手を見る",
    descReading: "ねんどごとのしめいせんしゅをみる",
  },
];

export const navItems: readonly NavItem[] = allNavItems.filter((item) => {
  if (item.title === "応援歌" && !TEAM.features.cheerSongs) return false;
  return true;
});
