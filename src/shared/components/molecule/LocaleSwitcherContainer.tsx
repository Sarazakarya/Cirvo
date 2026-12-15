import { changeLocaleAction } from "@/i18n/locale";
import LocaleSwitcher from "./LocalSwitcher";


const LocaleSwitcherContainer = () => (
  <LocaleSwitcher changeLocaleAction={changeLocaleAction} />
);

export default LocaleSwitcherContainer;
