import React from "react";
import { Box, Flex, Text } from "@chakra-ui/react";

interface CustomToastProps {
  count: number;
}

/**
 * Outlined checkmark icon — matches the design exactly.
 * Chakra's CheckCircleIcon is FILLED (solid green disk).
 * The design uses an OUTLINED circle: a green ring with a checkmark drawn inside.
 * We build this with a bordered Box + inline SVG check path.
 */
const OutlinedCheckIcon: React.FC = () => (
  <Box
    as="span"
    display="inline-flex"
    alignItems="center"
    justifyContent="center"
    w="28px"
    h="28px"
    borderRadius="50%"
    border="2px solid #74C898"
    flexShrink={0}
  >
    {/* Simple checkmark SVG path */}
    <svg
      width="14"
      height="11"
      viewBox="0 0 14 11"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.5 5.5L5.5 9.5L12.5 1.5"
        stroke="#74C898"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </Box>
);

const CustomToast: React.FC<CustomToastProps> = ({ count }) => {
  return (
    /**
     * Gradient-border via the 1px padding trick:
     *  • Outer Box  → gradient as background + 1px padding → acts as the border
     *  • Inner Flex → solid dark background, borderRadius 1px less → sits inside
     * border-image-source is NOT used because it breaks border-radius.
     */
    <Box
      display="inline-block"
      borderRadius="12px"
      p="1px"
      /* Left-heavy green gradient blended over the base gray border color */
      background="linear-gradient(135deg, rgba(116,200,152,0.7) 0%, rgba(111,112,118,0.9) 40%, #6F7076 100%)"
      boxShadow="0px 0px 0px 1px rgba(40,41,50,0.04), 0px 2px 2px -1px rgba(40,41,50,0.04), 0px 4px 4px -2px rgba(40,41,50,0.04), 0px 8px 8px -4px rgba(40,41,50,0.06), 0px 16px 32px rgba(40,41,50,0.06)"
      minW="380px"
      maxW="480px"
    >
      {/* Inner pill — dark background with left-side green radial glow */}
      <Flex
        direction="row"
        align="center"
        pl="20px"
        pr="28px"
        py="18px"
        gap="16px"
        borderRadius="11px"
        /* Strong radial glow anchored at left-center, matching the design */
        background="radial-gradient(55% 300% at 0% 50%, rgba(116,200,152,0.18) 0%, rgba(116,200,152,0.04) 60%, transparent 100%), #3E3F47"
      >
        {/* Outlined circle checkmark icon */}
        <OutlinedCheckIcon />

        {/* Text block */}
        <Flex direction="column" gap="4px">
          <Text
            fontFamily="'Inter', sans-serif"
            fontWeight={700}
            fontSize="17px"
            lineHeight="20px"
            color="#FFFFFF"
            m={0}
            letterSpacing="-0.01em"
          >
            Incremented
          </Text>
          <Text
            fontFamily="'Inter', sans-serif"
            fontWeight={400}
            fontSize="16px"
            lineHeight="20px"
            color="rgba(255,255,255,0.80)"
            m={0}
          >
            Counter is now {count}
          </Text>
        </Flex>
      </Flex>
    </Box>
  );
};

export default CustomToast;
