import React from "react";
import {
  Box,
  Flex,
  Heading,
  Text,
  ChakraProvider,
} from "@chakra-ui/react";
import Counter from "./components/Counter";

const App: React.FC = () => {
  return (
    <ChakraProvider>
      <Box
        minH="100vh"
        background="linear-gradient(135deg, #1a1b22 0%, #2d2e3a 50%, #1a1b22 100%)"
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        fontFamily="'Inter', sans-serif"
        position="relative"
        overflow="hidden"
        _before={{
          content: '""',
          position: "absolute",
          top: "-30%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(116,200,152,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
        _after={{
          content: '""',
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(116,200,152,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      >
        <Flex
          direction="column"
          align="center"
          gap={10}
          zIndex={1}
          position="relative"
        >
          {/* Header */}
          <Flex direction="column" align="center" gap={2}>
            <Box
              px={4}
              py={1}
              borderRadius="full"
              bg="rgba(116,200,152,0.12)"
              border="1px solid rgba(116,200,152,0.25)"
              mb={2}
            >
              <Text
                fontFamily="'Inter', sans-serif"
                fontSize="11px"
                fontWeight={600}
                color="#74C898"
                letterSpacing="0.12em"
                textTransform="uppercase"
              >
                Yendou Counter
              </Text>
            </Box>
            <Heading
              fontFamily="'Inter', sans-serif"
              fontWeight={700}
              fontSize={{ base: "32px", md: "42px" }}
              color="#FFFFFF"
              textAlign="center"
              letterSpacing="-0.02em"
              lineHeight={1.1}
            >
              Click to Increment
            </Heading>
            <Text
              fontFamily="'Inter', sans-serif"
              fontWeight={400}
              fontSize="16px"
              color="rgba(255,255,255,0.45)"
              textAlign="center"
            >
              Each click fires a custom toast notification
            </Text>
          </Flex>

          {/* Counter widget */}
          <Counter />
        </Flex>
      </Box>
    </ChakraProvider>
  );
};

export default App;
