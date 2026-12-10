import { Hr, Link, Section, Text } from '@react-email/components';

export function Footer() {
  return (
    <Section className="w-full">
      <Hr />

      <Text className="font-regular text-[14px]">
        Living Docs -{' '}
        <Link href="https://bomberjacket.net">BomberJacket Networks</Link>.
      </Text>

      <Text className="text-xs text-[#B8B8B8]">
        BomberJacket Networks | 3260 163rd Ln NW, Andover, MN 55304
      </Text>
    </Section>
  );
}
