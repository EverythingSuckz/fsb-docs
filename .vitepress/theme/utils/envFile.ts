export type Values = Record<string, string>;

export interface EnvField {
  key: string;
  label: string;
  help?: string;
  link?: { text: string; href: string };
  example?: string;
  default?: string;
  required?: boolean;
  type?: "switch" | "users" | "tokens";
  /** Says what's wrong with a value that isn't empty. */
  check?: (value: string) => string | undefined;
}

export interface EnvGroup {
  title: string;
  about?: string;
  fields: EnvField[];
}

const MAX_BOTS = 50;
const TOKEN = /^\d+:[\w-]+$/;

const split = (value: string) => value.split(/[\s,]+/).filter(Boolean);

function wholeNumber(min: number, max = Infinity) {
  return (value: string) => {
    if (/^\d+$/.test(value) && +value >= min && +value <= max) return;
    return max === Infinity
      ? `Enter a whole number, ${min} or higher.`
      : `Enter a whole number from ${min} to ${max}.`;
  };
}

function numberField(
  key: string,
  label: string,
  value: number,
  help: string,
  min = 1,
  max?: number,
): EnvField {
  return {
    key,
    label,
    help,
    default: String(value),
    check: wholeNumber(min, max),
  };
}

export const groups: EnvGroup[] = [
  {
    title: "From Telegram",
    fields: [
      {
        key: "API_ID",
        label: "API ID",
        link: {
          text: "Where do I find this?",
          href: "/getting-started/prerequisites#_1-api-id-and-api-hash",
        },
        example: "1234567",
        required: true,
        check: (v) =>
          /^\d+$/.test(v) ? undefined : "The API ID only has digits.",
      },
      {
        key: "API_HASH",
        label: "API hash",
        help: "On the same page as the API ID.",
        example: "0123456789abcdef0123456789abcdef",
        required: true,
        check: (v) =>
          /^[a-f0-9]{32}$/.test(v)
            ? undefined
            : "The API hash has 32 characters: digits and the letters a to f.",
      },
      {
        key: "BOT_TOKEN",
        label: "Bot token",
        link: {
          text: "Where do I find this?",
          href: "/getting-started/prerequisites#_2-bot-token",
        },
        example: "123456789:ABCdefGHI",
        required: true,
        check: (v) =>
          TOKEN.test(v)
            ? undefined
            : "Copy the whole token, like 123456789:ABCdefGHI.",
      },
      {
        key: "LOG_CHANNEL",
        label: "Channel ID",
        link: {
          text: "Where do I find this?",
          href: "/getting-started/prerequisites#_3-log-channel",
        },
        example: "-1001234567890",
        required: true,
        check: (v) =>
          /^-100\d+$/.test(v)
            ? undefined
            : "The channel ID starts with -100, then only digits.",
      },
    ],
  },
  {
    title: "Your links",
    fields: [
      {
        key: "ALLOWED_USERS",
        label: "Who can use the bot?",
        help: "Telegram user IDs with commas between them. Leave it empty to let everyone use it.",
        example: "123456789, 987654321",
        type: "users",
        check: (v) =>
          split(v).every((id) => /^\d+$/.test(id))
            ? undefined
            : "Use IDs, not usernames. They only have digits.",
      },
      {
        key: "HOST",
        label: "Address for your links",
        help: "The domain or IP people can reach your bot at. If it's empty, links only work in your own network.",
        example: "https://stream.example.com",
        check: (v) =>
          /^https?:\/\/[^\s/]+\/?$/.test(v)
            ? undefined
            : "Start with http:// or https:// and leave out what comes after the domain.",
      },
      numberField(
        "PORT",
        "Port",
        8080,
        "Where the bot waits for visitors.",
        1,
        65535,
      ),
    ],
  },
  {
    title: "More bots",
    about: "Extra bots share the work when many people stream at once.",
    fields: [
      {
        key: "MULTI_TOKENS",
        label: "Tokens of the extra bots",
        help: `One per line, up to ${MAX_BOTS}. Leave out your main bot.`,
        example: "987654321:XYZabcDEF",
        type: "tokens",
      },
      {
        key: "USER_SESSION",
        label: "User session",
        help: "Lets the bot add the extra bots to your channel by itself.",
        link: {
          text: "How do I get one?",
          href: "/advanced/multi-bot#let-fsb-add-the-bots",
        },
        check: (v) =>
          /^[\w-]+$/.test(v)
            ? undefined
            : "Copy the whole session, without spaces.",
      },
    ],
  },
  {
    title: "Streaming speed",
    about: "The defaults work well for most people.",
    fields: [
      numberField(
        "STREAM_CONCURRENCY",
        "Parts to load at once",
        4,
        "For each stream. Higher can be faster, but Telegram may slow you down.",
      ),
      numberField(
        "STREAM_BUFFER_COUNT",
        "Parts to load ahead",
        8,
        "Higher is smoother, but needs more memory.",
      ),
      numberField(
        "STREAM_TIMEOUT_SEC",
        "Seconds to wait for a part",
        30,
        "Raise it on slow connections.",
      ),
      numberField(
        "STREAM_MAX_RETRIES",
        "Tries for each part",
        3,
        "The stream stops after this many.",
      ),
    ],
  },
  {
    title: "Telegram's limits",
    about: "Only change these if Telegram keeps asking your bot to wait.",
    fields: [
      numberField(
        "FLOOD_WAIT_MAX_RETRIES",
        "Tries after Telegram asks to wait",
        10,
        "0 means no limit.",
        0,
      ),
      numberField(
        "FLOOD_WAIT_MAX_WAIT_SEC",
        "Longest wait to accept, in seconds",
        300,
        "If Telegram asks for more, the request fails.",
      ),
      numberField(
        "RATE_LIMIT_INTERVAL_MS",
        "Milliseconds between requests",
        100,
        "For each bot.",
      ),
      numberField(
        "RATE_LIMIT_BURST",
        "Requests allowed back to back",
        5,
        "For each bot.",
      ),
      numberField(
        "SEND_DELAY_MS",
        "Milliseconds between replies in a chat",
        250,
        "0 turns it off.",
        0,
      ),
    ],
  },
  {
    title: "Other settings",
    fields: [
      {
        key: "OWNER_ID",
        label: "Owner",
        help: "The Telegram user ID that can use /stats. If it's empty, the first allowed user can.",
        example: "123456789",
        check: (v) =>
          /^\d+$/.test(v) ? undefined : "A user ID only has digits.",
      },
      numberField(
        "HASH_LENGTH",
        "Length of the code in links",
        6,
        "Longer codes are harder to guess.",
        5,
        32,
      ),
      {
        key: "USE_SESSION_FILE",
        label: "Remember the extra bots' logins",
        help: "Makes restarts faster.",
        default: "true",
        type: "switch",
      },
      {
        key: "USE_PUBLIC_IP",
        label: "Look up my public IP for links",
        help: "Only used without an address above, and only works if port 80 is open too.",
        default: "false",
        type: "switch",
      },
      {
        key: "DEV",
        label: "Show detailed logs",
        default: "false",
        type: "switch",
      },
    ],
  },
];

export const fields = groups.flatMap((group) => group.fields);

/** What's wrong with a field, or nothing if the bot can use it. */
export function problem(field: EnvField, values: Values): string | undefined {
  const value = (values[field.key] ?? "").trim();
  if (!value) return field.required ? "The bot needs this." : undefined;
  if (field.type !== "tokens") return field.check?.(value);

  const tokens = split(value);
  const wrong = tokens.findIndex((token) => !TOKEN.test(token));
  if (wrong !== -1) return `Line ${wrong + 1} isn't a bot token.`;
  if (new Set(tokens).size < tokens.length)
    return "One token is in here twice.";
  if (tokens.includes((values.BOT_TOKEN ?? "").trim()))
    return "Your main bot is in here too. Remove it.";
  if (tokens.length > MAX_BOTS) return `You can add up to ${MAX_BOTS} bots.`;
}

/** The text of fsb.env, without empty and default values. */
export function envFile(values: Values): string {
  const lines: string[] = [];
  for (const field of fields) {
    const value = (values[field.key] ?? "").trim();
    if (!value || value === field.default) continue;
    if (field.type === "tokens") {
      split(value).forEach((token, i) =>
        lines.push(`MULTI_TOKEN${i + 1}=${token}`),
      );
    } else if (field.type === "users") {
      lines.push(`${field.key}=${split(value).join(",")}`);
    } else {
      lines.push(`${field.key}=${value.replace(/\/$/, "")}`);
    }
  }
  return lines.length ? lines.join("\n") + "\n" : "";
}
