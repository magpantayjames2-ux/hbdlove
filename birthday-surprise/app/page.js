import Experience from "@/components/Experience";
import { getPhotos } from "@/lib/photos";

export default function Page() {
  return <Experience photos={getPhotos()} />;
}
