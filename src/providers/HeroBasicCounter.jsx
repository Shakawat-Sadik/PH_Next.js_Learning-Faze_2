"use client";
import { Card } from "@heroui/react";
import { Button, ButtonGroupSeparator } from "@heroui/react";
import { ButtonGroup } from "@heroui/react";
import { useState } from "react";

const HeroBasicCounter = ({variant, digit}) => {
    const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <ButtonGroup>
        <Button onClick={() => {setCount(count => count+1)}} variant={variant}>
          Increase
        </Button>
        <ButtonGroupSeparator></ButtonGroupSeparator>
        <Button onClick={() => {setCount(count => count === 0? 0 : count-1)}} variant={variant}>
          Decrease
        </Button>
      </ButtonGroup>
      <Card className="w-full flex justify-center items-center h-[10vh]">
        <Card.Header>
          <Card.Title className={digit}>{count}</Card.Title>
        </Card.Header>
      </Card>
    </div>
  );
};

export default HeroBasicCounter;
