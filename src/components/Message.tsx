type Props = {
  role: "user" | "bot";
  text: string;
};

export default function Message({ role, text }: Props) {
  return (
    <div className={`message ${role}`}>
      <p>{text}</p>
    </div>
  );
}