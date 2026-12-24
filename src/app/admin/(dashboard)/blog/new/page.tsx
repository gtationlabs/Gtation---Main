import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { BlogEditor } from "@/components/admin/BlogEditor";

export default function AdminBlogNewPage() {
  return (
    <div>
      <AdminTopbar
        title="Blog Editor"
        subtitle="Write, optimise and publish an article"
      />
      <BlogEditor post={null} />
    </div>
  );
}
