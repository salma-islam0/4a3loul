import { getCurrentUser, isSuperAdmin } from "@/lib/verifyAdmin";
import { redirect } from "next/navigation";
import SignupForm from "./SignupForm";

const AddAdminPage = async () => {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }
  if (!isSuperAdmin(user)) {
    redirect("/");
  }

  return <SignupForm />;
};

export default AddAdminPage;
