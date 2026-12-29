import { slides } from "@/components/recap/slides";
import { Story } from "@/components/recap/story";
import { PracticeApp } from "@/features/practice/practice-app";
import { useLocation } from "@/hooks/use-location";

export default function App() {
  const { pathname } = useLocation();
  return /\/app\/?$/.test(pathname) ? <PracticeApp /> : <Story slides={slides} />;
}
