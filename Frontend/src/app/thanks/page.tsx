import Success from "@/components/successmessage/success";

const App = () => {
  return (
    <div className="flex items-center justify-center h-[600px] overflow-hidden ">
      <Success
        message="Thank You!"
        description="We've received your message. Our inbox is quite busy, but we're working hard to get back to you as quickly as we can. Thanks for your patience!"
        phoneNumber="+880 1620 353926"
        address="Level-4, Keari Plaza, Sat Masjid Road, Dhanmondi-15, Dhaka-1209"
      />
    </div>
  );
};

export default App;
