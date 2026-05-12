import HeroBasicCounter from "@/providers/HeroBasicCounter";

const page = () => {
    return (
        <div className="min-h-full w-full flex flex-col flex-1 items-center justify-center">
            <h2 className="text-center text-7xl m-10">Hero Page</h2>
            <HeroBasicCounter digit="text-5xl" />
        </div>
    );
};

export default page;