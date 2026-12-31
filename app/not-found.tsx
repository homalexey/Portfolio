import { BtnLink } from "@/components/common";

export default function NotFound() {
  return (
    <div className="wrap py-28 md:py-40">
      <p className="eyebrow text-brand">Ошибка 404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">Эту сцену вырезали при монтаже</h1>
      <p className="mt-6 mb-8 text-lg text-muted-foreground">Такой страницы нет. Все работы собраны на главной.</p>
      <BtnLink href="/" size="xl">На главную</BtnLink>
    </div>
  );
}
