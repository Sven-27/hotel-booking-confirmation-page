import ConfirmationHeader from './ConfirmationHeader';
import ReceiptCard from './ReceiptCard';
import WelcomeCard from './WelcomeCard';
// import Bottomcards from '../Bottomcards';

const Confirmation: React.FC = () => {
  return (
    <div className="pt-[20px] px-[16px] xl:px-[var(--spacing-40)] xl:pt-[var(--spacing-32)] mt-[48px] md:mt-[64px] lg:mt-0">
      <ConfirmationHeader />
      <div className="sun flex flex-col-reverse items-center md:flex-row md:justify-center group relative lg:z-[20]">
        <ReceiptCard />
        <WelcomeCard />
        <small className="red-star absolute bottom-[-30px] uppercase text-preset-10 text-neutral-600 flex items-center gap-[12px]">
          Hover to fan
        </small>
        
      </div>
      
    </div>
  );
};

export default Confirmation;