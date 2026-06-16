interface PageTitleProps {
  children: string;
  id: string;
}

export function PageTitle({ children, id }: PageTitleProps) {
  return (
    <h1 id={id} className="page-title">
      {children}
    </h1>
  );
}
