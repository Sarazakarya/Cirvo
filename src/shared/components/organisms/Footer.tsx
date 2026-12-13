import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Logo3D } from "@/assets/images/img";
import { footerColumns } from "@/shared/utils/data";

const Footer = () => {
  const t = useTranslations("footer");

  return (
    <footer className="ds-bg-card border-border border-t">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <Image
                src={Logo3D}
                alt="Cirvo"
                width={40}
                height={40}
                className="size-8 object-contain"
              />

              <span className="ds-text-md ds-text-primary font-bold">
                {t("brandName")}
              </span>
            </div>

            <p className="ds-text-xs ds-text-secondary mt-3 max-w-xs leading-relaxed">
              {t("tagline")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-8 md:col-span-7">
            {footerColumns.map((col) => (
              <div key={col.key}>
                <h3 className="ds-text-xs ds-text-primary font-semibold">
                  {t(`columns.${col.key}.title`)}
                </h3>

                <ul className="mt-3 space-y-2">
                  {col.links.map((link) => (
                    <li key={link.key}>
                      <Link
                        href={link.href}
                        className="ds-text-xs ds-text-secondary hover:ds-text-primary font-normal transition-colors"
                      >
                        {t(`columns.${col.key}.links.${link.key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
