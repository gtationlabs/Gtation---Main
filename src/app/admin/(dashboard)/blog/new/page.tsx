import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getMediaPickerData } from "@/server/queries/media-picker";

export default async function AdminBlogNewPage() {
  const picker = await getMediaPickerData();
  return (
    <div>
      <AdminTopbar
        title="Blog Editor"
        subtitle="Write, optimise and publish an article"
      />
      <BlogEditor post={null} media={picker.items} configured={picker.configured} />
    </div>
  );
}
