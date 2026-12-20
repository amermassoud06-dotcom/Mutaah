import PageHero from "@/components/page-hero";
import PasswordResetForm from "@/components/password-reset-form";
export const metadata={title:"Reset Password | MUTAAH"};
export default function ResetPasswordPage(){return <><PageHero title="Reset Password" description="Recover access to your MUTAAH account." breadcrumbs={["Account Security"]}/><section className="section container"><div className="account-auth-wrap"><PasswordResetForm/></div></section></>;}
