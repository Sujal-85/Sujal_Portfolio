/* Maps a stack/tool name to its logo in images/icons/stack/. Returns null when there is no logo. */
(function () {
  var D = 'images/icons/stack/';
  var RULES = [
    [/^react native|expo/i, 'reactnative.svg'], [/react flow|xyflow/i, 'xyflow.svg'], [/react hook form/i, 'reacthookform.svg'],
    [/tanstack/i, 'tanstack.svg'], [/^react/i, 'react.svg'], [/next\.?js/i, 'nextjs.svg'],
    [/typescript/i, 'typescript.svg'], [/javascript/i, 'javascript.svg'], [/nodemailer/i, 'nodemailer.svg'], [/node/i, 'nodejs.svg'], [/express/i, 'express.svg'],
    [/python/i, 'python.svg'], [/flask/i, 'flask.svg'], [/shorebird/i, 'shorebird.svg'], [/google maps/i, 'googlemaps.svg'], [/flutter|pub\.dev/i, 'flutter.svg'], [/dart/i, 'dart.svg'],
    [/kotlin/i, 'kotlin.svg'], [/swift/i, 'swift.svg'], [/vite/i, 'vite.svg'], [/tailwind/i, 'tailwindcss.svg'],
    [/shadcn/i, 'shadcnui.svg'], [/framer/i, 'framer.svg'], [/gsap|greensock/i, 'greensock.svg'], [/zod/i, 'zod.svg'],
    [/i18next/i, 'i18next.svg'], [/cloud functions/i, 'googlecloudfunctions.svg'], [/firebase|firestore/i, 'firebase.svg'], [/supabase/i, 'supabase.svg'],
    [/postgres|pgvector/i, 'postgresql.svg'], [/mongo/i, 'mongodb.svg'], [/mysql/i, 'mysql.svg'],
    [/cloud run/i, 'googlecloudrun.svg'], [/google cloud|gcp/i, 'googlecloud.svg'], [/\baws\b|amazon web/i, 'aws.svg'], [/docker/i, 'docker.svg'], [/vercel/i, 'vercel.svg'],
    [/whatsapp/i, 'whatsapp.svg'], [/gemini/i, 'googlegemini.svg'], [/claude|anthropic/i, 'claude.svg'],
    [/\bmcp\b|model context/i, 'modelcontextprotocol.svg'], [/n8n/i, 'n8n.png'], [/playwright/i, 'playwright.svg'],
    [/figma/i, 'figma.svg'], [/lenis/i, 'lenis.svg'], [/antigravity/i, 'antigravity.svg'], [/webhook/i, 'webhooks.svg'], [/github/i, 'github.svg'], [/\bgit\b/i, 'git.svg']
  ];
  window.techIcon = function (name) {
    name = String(name || '');
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(name)) return D + RULES[i][1];
    return null;
  };
})();
