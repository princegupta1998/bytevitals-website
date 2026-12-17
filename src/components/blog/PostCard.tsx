import Image from "next/image";
import Link from "next/link";
import { formatDate, type BlogPost } from "@/lib/blog";
import SanityImg from "./SanityImg";

/** Blog listing card. Uses the cover image when there is one, otherwise a branded cover. */
export default function PostCard({ post, index = 0, feature = false, headingLevel = "h2" }: { post: BlogPost; index?: number; feature?: boolean; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link href={`/blog/${post.slug}`} className={`post${feature ? " feature" : ""}`}>
      <div className={`cover cover-${(index % 5) + 1}`}>
        {post.cover?.asset ? (
          <SanityImg image={post.cover} alt="" aspect={feature ? 4 / 3 : 2} sizes={feature ? "(max-width: 900px) 100vw, 640px" : "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"} priority={feature} className="cover-img" />
        ) : post.coverUrl ? (
          <Image src={post.coverUrl} alt="" fill className="cover-img" priority={feature} sizes={feature ? "(max-width: 900px) 100vw, 640px" : "(max-width: 600px) 100vw, (max-width: 900px) 50vw, 400px"} />
        ) : (
          <div className="cover-px" />
        )}
        <span>{post.category.title}</span>
      </div>
      <div className="pb">
        <H>{post.title}</H>
        <p>{post.description}</p>
        <small><time dateTime={post.date}>{formatDate(post.date, "short")}</time> · {post.readMins} min read</small>
      </div>
    </Link>
  );
}
