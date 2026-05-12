import ThemeSwitch from "@/providers/ThemeSwitch";
import { Button } from "@heroui/react";
import { ButtonGroup } from "@heroui/react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="sticky flex flex-row items-center justify-between w-full p-4 bg-zinc-300/50 dark:bg-zinc-900/50 text-foreground">
      <h3 className="text-3xl text-center p-2 m-4">LOGOhAIR</h3>
      <div className="flex flex-row items-center justify-center gap-5 text-lg">
        <Link href="/">Home</Link>
        <Link href="/hero">Hero</Link>
        <Link href="/products">Products</Link>
      </div>

      <div className="flex justify-center gap-2">
        <ButtonGroup>
          <Button variant="primary">Login</Button>
          <Button variant="primary">Signup</Button>
        </ButtonGroup>
        <ThemeSwitch />
      </div>
    </nav>
  );
};

export default Navbar;
