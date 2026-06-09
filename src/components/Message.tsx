import { faker } from "@faker-js/faker";

type MessageProps = {
  text: string;
};

const Message = ({ text }: MessageProps) => {
  const name = faker.person.fullName();
  const avatar = faker.image.avatar();

  return (
    <div className="message">
      <img src={avatar} alt="avatar" width="50" />

      <div>
        <strong>{name}</strong>
        <p>💬 {text}</p>
      </div>
    </div>
  );
};

export default Message;