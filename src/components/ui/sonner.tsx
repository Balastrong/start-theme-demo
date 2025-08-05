import { Toaster as Sonner, ToasterProps } from "sonner";
import { useTheme } from "~/lib/ThemeProvider";

const Toaster = ({ ...props }: ToasterProps) => {
  const { userTheme } = useTheme();

  return (
    <Sonner
      theme={userTheme as ToasterProps["theme"]}
      className="toaster group"
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
