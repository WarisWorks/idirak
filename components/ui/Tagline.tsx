import Brackets from "@/components/svg/Brackets";

interface TaglineProps {
  className?: string;
  children: React.ReactNode;
}

const Tagline: React.FC<TaglineProps> = ({ className, children }) => {
  return (
    <div className={`tagline flex items-center ${className || ""}`}>
      {Brackets("left")}
      <div className="mx-3 text-n-3">{children}</div>
      {Brackets("right")}
    </div>
  );
};

export default Tagline;
