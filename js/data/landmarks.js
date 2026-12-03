// Wahrzeichen je Präfektur (JIS-Code) für die Reisekarte.
// rows: Pixel-Art (Farben siehe ui.js PAL; Ziffern = animierte Pixel: 1 rotes Licht, 2 gelbes Licht, 3 Cyan-Leuchten,
// 4 Glanz, 5 fließendes Wasser, 6 Neon-Rosa, 7 Lava). a: Animation des ganzen Sprites, fx: Zusatzeffekt, t: „Bekannt für“.
const CASTLE = [
  '..4........4..',
  '..yRRRRRRRRy..',
  '...RRRRRRRR...',
  '....WWWWWW....',
  '....WkWWkW....',
  '..RRRRRRRRRR..',
  '.RRRRRRRRRRRR.',
  '...WWWWWWWW...',
  '...WkWWWWkW...',
  '.RRRRRRRRRRRR.',
  'RRRRRRRRRRRRRR',
  '..WWWWWWWWWW..',
  '..WkWWkkWWkW..',
  'ssssssssssssss',
];
const recolor = (rows, map) => rows.map(r => [...r].map(c => map[c] ?? c).join(''));

export const LANDMARKS = {
  1: { t: 'Schneefest von Sapporo, Skigebiete & Füchse', rows: [
    '...kkkk...', '...kkkk...', '..kkkkkk..', '...wwww...', '..wkwwkw..', '..wwoowww.', '...wwww...',
    '..rrrrrr..', '.wwwkwwww.', '.wwwwwwww.', '.wwwkwwww.', '..wwwwww..'], a: 'bob' },
  2: { t: 'Äpfel & das leuchtende Nebuta-Fest', rows: [
    '....u....', '....uGG..', '..rrurr..', '.r4rrrrr.', 'rwrrrrrrr', 'rrrrrrrrr', 'rrrrrrrrr', '.rrrrrrr.', '..rr.rr..'], a: 'bob' },
  3: { t: 'Nanbu-Eisenkessel & Wanko-Soba', rows: [
    '...DDDDDD....', '..D......D...', '...DDDDDD....', '..DDDDDDDD...', '.DDdDdDdDDDDD', 'DDDDDDDDDDD.D',
    'DdDdDdDdDdD..', '.DDDDDDDDD...', '..DDDDDDD....'], fx: 'steam' },
  4: { t: 'Tanabata-Sternenfest in Sendai', rows: [
    '....G.....', '...GGG....', '..GPGcG...', '..P.c.y...', '..P.c.y...', '..q.b.o...', '..P.c.y...',
    '..q.b.o...', '....G.....', '....G.....', '....G.....'], a: 'sway' },
  5: { t: 'Akita-Hunde – wie der treue Hachikō', rows: [
    '.o..o.......', '.oooo.......', 'ookoko......', '.owwwo....o.', '..ww.oooooo.', '...ooowwooo.',
    '...oooooooo.', '...o.o..o.o.', '...o.o..o.o.'], a: 'hop' },
  6: { t: 'Kirschen (Sakuranbo) & Onsen-Dorf Ginzan', rows: [
    '.....G....', '....GGu...', '....u.u...', '...u...u..', '..u....u..', '.rrr..rrr.', 'rrwrrrrwrr',
    'rrrrrrrrrr', '.rrr..rrr.'], a: 'sway' },
  7: { t: 'Akabeko – die rote Glücks-Kuh', rows: [
    '.k..........', '.rr.........', 'rrrr........', 'rkrr........', 'rrrrrrrrrr..', '.rryrrwrrrrr',
    '.rrrrrrrrrr.', '..rrrrrrrr..', '..k.k..k.k..', '..k.k..k.k..'], a: 'nod' },
  8: { t: 'Blaue Nemophila-Felder im Hitachi-Park', rows: [
    '.b...b..b...', 'bcb.bcbbcb.b', '.b.b.b..b.bc', '.G.bcb.G..b.', '.GG.b.GG.GG.', 'GGGGGGGGGGGG'], a: 'sway' },
  9: { t: 'Nikkō Tōshō-gū – prachtvoller Schrein', rows: [
    '..y........y..', '.dddddddddddd.', 'dddddddddddddd', '.yyyyyyyyyyyy.', '..wrwwwwwwrw..', '.dddddddddddd.',
    '.yyyy4yy4yyyy.', '..w.w....w.w..', '..w.w....w.w..', '..w.w....w.w..', '..r.r....r.r..', 'ssssssssssssss'] },
  10: { t: 'Daruma-Puppen aus Takasaki & Kusatsu-Onsen', rows: [
    '...rrrr...', '..rrrrrr..', '.rreeeerr.', '.rewkwker.', '.reeeeeer.', '.rrreerrr.', 'rrryrryrrr',
    'rrrryyrrrr', 'rrrrrrrrrr', '.rrrrrrrr.', '..rrrrrr..'], a: 'wob' },
  11: { t: 'Glockenturm von Kawagoe („Klein-Edo“)', rows: [
    '....d....', '...ddd...', '..ddddd..', '.ddddddd.', '...uuu...', '...u2u...', '...yyy...', '..ddddd..',
    '.ddddddd.', '...uuu...', '...u.u...', '...uuu...', '...u.u...', '..uuuuu..'], a: 'sway' },
  12: { t: 'Flughafen Narita – Japans Tor zur Welt', sprite: 'plane', a: 'fly' },
  13: { t: 'Tokyo Skytree – 634 m hoch', rows: [
    '....1....', '....s....', '....s....', '...sws...', '...w3w...', '....s....', '....s....', '...sss...',
    '...s3s...', '...sws...', '....s....', '...sss...', '..ss.ss..', '..s3.3s..', '.ss...ss.', '.s.....s.',
    'ss.....ss', 'sw.....ws'] },
  14: { t: 'Großer Buddha von Kamakura & Hafen Yokohama', rows: [
    '.....t4t.....', '....ttttt....', '....sssss....', '....sksks....', '....sssss....', '.....sss.....',
    '...ttttttt...', '..ttttttttt..', '..tttsssttt..', '.ttttssstttt.', 'ttttttttttttt', 'ddddddddddddd'] },
  15: { t: 'Reis (Koshihikari) & Sake', rows: [
    '.y...y...y..', 'yay.yay.yay.', '.ya..ya..ya.', '..G...G...G.', '.GG..GG..GG.', '..G...G...G.',
    '.GG..GG..GG.', '..G...G...G.', 'b5bbbbb5bbbb'], a: 'sway' },
  16: { t: 'Leuchtkalmare in der Toyama-Bucht', rows: [
    '....3....', '...333...', '..33333..', '..3B3B3..', '..33333..', '..3k3k3..', '...333...', '..3.3.3..',
    '.3..3..3.', '.3..3..3.'], a: 'bob' },
  17: { t: 'Kenroku-en-Garten & Blattgold aus Kanazawa', rows: [
    '....s.....', '..sssss...', '.sssssss..', '...s2s....', '...sss....', '.sssssss..', '..s....s..',
    '..s....s..', '..s.....s.', '..s.....s.', 'bb5bbbbb5b'] },
  18: { t: 'Dinosaurier-Fossilien – Japans Dino-Land', rows: [
    '.........GGGG.', '........GGkGGG', '........GGGGGG', '........GGGw..', '..G....GGGG...', '.GGG..GGGGG...',
    'GGGGGGGGGG.G..', '.GGGllllGG....', '...GGGGGG.....', '....G..G......', '....G..G......', '...GG.GG......'], a: 'nod' },
  19: { t: 'Chūrei-tō-Pagode mit Blick auf den Fuji', rows: [
    '.....y.....', '.....y.....', '....rrr....', '..rrrrrrr..', '....wrw....', '...rrrrr...', '.rrrrrrrrr.',
    '....wrw....', '...rrrrr...', '.rrrrrrrrr.', '....wrw....', '...rrrrr...', 'rrrrrrrrrrr', '...wrrrw...',
    '...wrrrw...'], fx: 'petals' },
  20: { t: 'Schneeaffen im Onsen & die Japanischen Alpen', rows: [
    '...uuuuu....', '..uueeeuu...', '..uerkreu...', '..uerrreu...', '...uuuuu....', '..uuuuuuu...',
    'cccccccccccc', 'c5cccc5ccccc', 'cccc5ccccc5c'], fx: 'steam' },
  21: { t: 'Shirakawa-gō – Häuser mit steilen Strohdächern', rows: [
    '......mm......', '.....mmmm.....', '....mmuumm....', '...mmuuuumm...', '..mmuuuuuumm..', '.mmuuwuuwuumm.',
    'mmuuuuuuuuuumm', '..uuuuuuuuuu..', '..u2wuuuuw2u..', '..uuuuuuuuuu..', 'mmmmmmmmmmmmmm'] },
  22: { t: 'Fuji-san (3.776 m) & grüner Tee', sprite: 'fuji', fx: 'cloud' },
  23: { t: 'Burg Nagoya mit goldenen Shachihoko', rows: recolor(CASTLE, { R: 't', W: 'w' }) },
  24: { t: 'Ise-Schrein & Perlen aus der Ago-Bucht', rows: [
    '..ssssssss..', '.sddddddds..', 'sdd.ww..dds.', 'sd.w44w..ds.', 'sd.wwww..ds.', 'sddddddddds.', '.ssssssssss.'] },
  25: { t: 'Biwa-See – Japans größter See', rows: [
    '......w.......', '......ww......', '......www.....', '......wwww....', '......u.......', '..uuuuuuuuuu..',
    '...uuuuuuuu...', 'bbbbbbbbbbbbbb', 'b5bbbbb5bbbbb5'], a: 'rock' },
  26: { t: 'Goldener Pavillon & 1.600 Tempel', rows: [
    '......44......', '.....yyyy.....', '...yyyyyyyy...', '.....yyyy.....', '....yaaaay....', '..yyyyyyyyyy..',
    '....yayyay....', '..UUUUUUUUUU..', '....uwuuwu....', '..uuuuuuuuuu..', 'bbbbbbbbbbbbbb', 'b5bbb5bbbb5bbb'], fx: 'petals' },
  27: { t: 'Dōtonbori-Neon, Takoyaki & Burg Osaka', rows: [
    '...1...', '..sss..', '.s6s3s.', '.sssss.', '..sss..', '..s2s..', '..sss..', '..s3s..', '.sssss.',
    '.s6s2s.', 'ss...ss', 's.....s'] },
  28: { t: 'Burg Himeji – der „Weiße Reiher“', rows: recolor(CASTLE, { R: 'd', W: 'w', 4: 'd', y: 'd' }) },
  29: { t: 'Zahme Rehe & der Große Buddha von Nara', rows: [
    '.u.u........', '.uuu........', '..uu.u......', '.ueeu.......', '.kueu.......', '..uuuuuuuu..', '...uuwuuwuu.',
    '...uuuuuuuu.', '...u.u..u.u.', '...u.u..u.u.', '...U.U..U.U.'], a: 'nod' },
  30: { t: 'Nachi-Wasserfall – 133 m tief', rows: [
    'GGGGd.dGGGGG', 'GGGdd5ddGGGG', 'GGdd555ddGGG', 'Gddd555dddGG', 'ddd.555.dddG', 'dd..555..ddd', 'd...555...dd',
    'd...555....d', '....555.....', '....555.....', '...55555....', '..5bbbbb5...', '.bbbbbbbbb..'] },
  31: { t: 'Sanddünen von Tottori', rows: [
    '..uu..........', '.uuuu...uu....', '.ku.u..uuuu...', '....u.uuuuuu..', '....uuuuuuuuu.', '.....uuuuuuuu.',
    '.....u.u..u.u.', '.....u.u..u.u.', 'aaaaaaaaaaaaaa', 'aaeaaaaaeaaaaa'], a: 'walk' },
  32: { t: 'Izumo-Taisha – Treffpunkt der Götter', rows: [
    '..dddddddddd..', '.dddddddddddd.', 'dddddddddddddd', '..aaaaaaaaaa..', '..ayayayayaa..', '...w..w..w....',
    '..uuuuuuuuuu..', '..u.u....u.u..', '..uuuuuuuuuu..', '..u.u....u.u..', 'ssssssssssssss'] },
  33: { t: 'Momotarō – der Pfirsichjunge', rows: [
    '.....u....', '...GGuGG..', '..GG.u.GG.', '...qPPPq..', '..qPPwPPq.', '.qPPPPwPPq', '.qPPPPPPPq',
    '.qqPPPPPqq', '..qqPPPqq.', '....qqq...'], a: 'bob' },
  34: { t: 'Schwimmendes Torii von Miyajima & Friedenspark', rows: [
    'rr..........rr', 'rrrrrrrrrrrrrr', '.rrrrrrrrrrrr.', '...r......r...', '.rrrrrrrrrrrr.', '..r.r....r.r..',
    '..r.r....r.r..', '..r.r....r.r..', 'bbrbrbbbbrbrbb', 'b5bbbb5bbbb5bb', 'bbb5bbbbb5bbbb'] },
  35: { t: 'Kugelfisch (Fugu) aus Shimonoseki', rows: [
    '..o.o.o.o....', '.oyyyyyyyo...', 'oyywkyyyyyoo.', 'oyyyyyyyyyoyo', 'oywwwwwwwyooo', '.owwwwwwwo.o.', '..o.o.o.o....'], a: 'puff' },
  36: { t: 'Strudel von Naruto & Awa-Odori-Tanz', rows: [
    '....bbbb....', '..bbcccbbb..', '.bccbbbbccb.', '.bcbbccbbcb.', 'bcbbcwwcbbcb', 'bcbcwbbwcbcb', 'bcbcwbbwcbcb',
    'bcbbcwwcbbcb', '.bcbbccbbcb.', '.bccbbbbccb.', '..bbcccbbb..', '....bbbb....'], a: 'spin' },
  37: { t: 'Sanuki-Udon – Japans Nudel-Präfektur', rows: [
    '.wwwwwwwwww.', '.wwewwwwGww.', 'DDDDDDDDDDDD', 'DrrDDDDDDrrD', '.DDDDDDDDDD.', '..DDDDDDDD..', '...rrrrrr...'], fx: 'steam' },
  38: { t: 'Mikan-Mandarinen & Dōgo-Onsen', rows: [
    '....GG...', '...GGu...', '..ooooo..', '.oooyooo.', 'oooyoooo.', 'ooooooooo', '.ooooooo.', '..ooooo..'], a: 'bob' },
  39: { t: 'Katsuo (Bonito) & Sakamoto Ryōma', rows: [
    '..........B..', '.nnnnnnnn.BB.', 'nkBBBBBBBBBB.', 'nBwwswwswBBB.', '.nwwwwwwwn.BB', '..........B..'], a: 'jump' },
  40: { t: 'Hakata-Ramen & Yatai-Garküchen', rows: [
    '.u........u.', '.oowyyoPPoo.', 'rrrrrrrrrrrr', 'rwrrwrrwrrwr', '.rrrrrrrrrr.', '..rrrrrrrr..', '...dddddd...'], fx: 'steam' },
  41: { t: 'Heißluftballon-Fiesta von Saga', rows: [
    '...rrr...', '.rrryrrr.', 'rryyyyyrr', 'ryyrrryyr', 'rrrrrrrrr', 'rryyyyyrr', '.rrrrrrr.', '..rrrrr..',
    '...s.s...', '...s.s...', '...uuu...', '...uuu...'], a: 'float' },
  42: { t: 'Dejima – 200 Jahre Japans Fenster zur Welt', rows: [
    '......r.......', '......w.......', '....wwwww.....', '...wwwwwww....', '.....u........', '..wwwwwww.....',
    '..wwwwwwww....', '......u.......', 'uuuuuuuuuuuuu.', '.uUuUuUuUuuu..', '..uuuuuuuuu...'], a: 'rock' },
  43: { t: 'Burg Kumamoto & Vulkan Aso', rows: recolor(CASTLE, { R: 'k', W: 'D', y: 'd', 4: 'd' }) },
  44: { t: 'Beppu – Stadt der heißen Quellen', rows: [
    '..d......d....', '.ddd.cccc.dd..', 'dddcccccccccdd', 'dcc5ccccc5ccdd', 'ddcccc5ccccdd.', '.dddddddddd...'], fx: 'steam' },
  45: { t: 'Palmen, Surfen & Sonnenschein', rows: [
    '..GG..GG..', '.GGGGGGGGG', 'GG..GuGG.G', 'G...uu...G', '....u.....', '....u.....', '...u......', '...u......',
    '...u......', '...u......', '..aaaa....', '.aaaaaa...'], a: 'sway' },
  46: { t: 'Sakurajima – ein aktiver Vulkan', rows: [
    '......7..7......', '.....dr77rd.....', '....dddrrddd....', '...ddddddddddd..', '..dddDddddDdddd.',
    '.ddDDdddddDDdddd', 'dddDDDddddDDDddd', 'GGGGGGGGGGGGGGGG'], fx: 'smoke' },
  47: { t: 'Korallenriffe, Meeresschildkröten & Shuri-Burg', rows: [
    '......GGG....', '....GGGGGGG..', '..eGGtGtGtGGe', '.eeGtGtGtGtGe', '..eGGGGGGGGG.', '....e....e...'], a: 'swim' },
};

// Verschiebung (in Rasterzellen), damit sich Wahrzeichen in engen Gegenden nicht überdecken
export const LM_OFFSET = {
  13: [-2, -1], 14: [0, 2], 11: [-3, -1], 12: [2, 1], 27: [-1, 0], 29: [2, 3], 26: [0, -1], 28: [-2, 0],
  30: [0, 2], 36: [3, -1], 37: [0, -1], 41: [-1, 0], 42: [-2, 1], 40: [1, -1], 24: [1, 2], 25: [1, -1],
};
