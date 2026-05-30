import React from "react";
import { Button, Text, VStack, Box } from "@chakra-ui/react";
import { useToast } from "@chakra-ui/react";
import { useCounter } from "../context/CounterContext";
import CustomToast from "./CustomToast";

const Counter: React.FC = () => {
  const { count, increment } = useCounter();
  const toast = useToast();

  const handleIncrement = () => {
    increment();
    const nextCount = count + 1;

    toast({
      position: "bottom-right",
      duration: 3000,
      isClosable: true,
      render: () => <CustomToast count={nextCount} />,
    });
  };

  return (
    <VStack spacing={6} align="center">
      <Box
        px={10}
        py={8}
        borderRadius="16px"
        bg="rgba(255,255,255,0.04)"
        border="1px solid rgba(255,255,255,0.08)"
        backdropFilter="blur(12px)"
        boxShadow="0 8px 32px rgba(0,0,0,0.3)"
        minW="280px"
        textAlign="center"
      >
        <Text
          fontFamily="'Inter', sans-serif"
          fontSize="18px"
          fontWeight={400}
          color="rgba(255,255,255,0.5)"
          mb={2}
          letterSpacing="0.04em"
          textTransform="uppercase"
        >
          Current count
        </Text>
        <Text
          fontFamily="'Inter', sans-serif"
          fontSize="72px"
          fontWeight={700}
          color="#FFFFFF"
          lineHeight={1}
          bgGradient="linear(to-br, #74C898, #4aa87a)"
          bgClip="text"
        >
          {count}
        </Text>
      </Box>

      <Button
        onClick={handleIncrement}
        fontFamily="'Inter', sans-serif"
        fontWeight={600}
        fontSize="16px"
        px={10}
        py={6}
        borderRadius="12px"
        background="linear-gradient(135deg, #74C898 0%, #4aa87a 100%)"
        color="#FFFFFF"
        _hover={{
          background: "linear-gradient(135deg, #86d4a8 0%, #5bbf8a 100%)",
          transform: "translateY(-2px)",
          boxShadow: "0 8px 24px rgba(116,200,152,0.35)",
        }}
        _active={{
          transform: "translateY(0px)",
          boxShadow: "0 2px 8px rgba(116,200,152,0.2)",
        }}
        transition="all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)"
        boxShadow="0 4px 16px rgba(116,200,152,0.25)"
      >
        +1
      </Button>
    </VStack>
  );
};

export default Counter;
