(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,424420,a=>{"use strict";a.i(940668),a.i(361838);var b=a.i(785395);a.i(788361);let c=String.raw,d=c`\[\^?`,e=`c.? | C(?:-.?)?|${c`[pP]\{(?:\^?[-\x20_]*[A-Za-z][-\x20\w]*\})?`}|${c`x[89A-Fa-f]\p{AHex}(?:\\x[89A-Fa-f]\p{AHex})*`}|${c`u(?:\p{AHex}{4})? | x\{[^\}]*\}? | x\p{AHex}{0,2}`}|${c`o\{[^\}]*\}?`}|${c`\d{1,3}`}`;RegExp(c`
  \\ (?:
    ${e}
    | [gk]<[^>]*>?
    | [gk]'[^']*'?
    | .
  )
  | \( (?:
    \? (?:
      [:=!>({]
      | <[=!]
      | <[^>]*>
      | '[^']*'
      | ~\|?
      | #(?:[^)\\]|\\.?)*
      | [^:)]*[:)]
    )?
    | \*[^\)]*\)?
  )?
  | (?:${/[?*+][?+]?|\{(?:\d+(?:,\d*)?|,\d+)\}\??/.source})+
  | ${d}
  | .
`.replace(/\s+/g,""),"gsu"),RegExp(c`
  \\ (?:
    ${e}
    | .
  )
  | \[:(?:\^?\p{Alpha}+|\^):\]
  | ${d}
  | &&
  | .
`.replace(/\s+/g,""),"gsu");let f=String.raw`\(\?(?:[:=!>A-Za-z\-]|<[=!]|\(DEFINE\))`;Object.freeze({DEFAULT:"DEFAULT",CHAR_CLASS:"CHAR_CLASS"}),RegExp(String.raw`(?<noncapturingStart>${f})|(?<capturingStart>\((?:\?<[^>]+>)?)|\\?.`,"gsu");let g=String.raw`(?:[?*+]|\{\d+(?:,\d*)?\})`;RegExp(String.raw`
\\(?: \d+
  | c[A-Za-z]
  | [gk]<[^>]+>
  | [pPu]\{[^\}]+\}
  | u[A-Fa-f\d]{4}
  | x[A-Fa-f\d]{2}
  )
| \((?: \? (?: [:=!>]
  | <(?:[=!]|[^>]+>)
  | [A-Za-z\-]+:
  | \(DEFINE\)
  ))?
| (?<qBase>${g})(?<qMod>[?+]?)(?<invalidQ>[?*+\{]?)
| \\?.
`.replace(/\s+/g,""),"gsu");let h=String.raw,i=h`\\g<(?<gRNameOrNum>[^>&]+)&R=(?<gRDepth>[^>]+)>`,j=h`\(\?R=(?<rDepth>[^\)]+)\)|${i}`,k=h`\(\?<(?![=!])(?<captureName>[^>]+)>`;h`${k}|(?<unnamed>\()(?!\?)`,RegExp(h`${k}|${j}|\(\?|\\?.`,"gsu");var l=String.fromCodePoint,m=String.raw,n={},o=globalThis.RegExp;function p(a){let b=l(a);return[b.toLowerCase(),b]}function q(a,b){return(function(a,b){let c=[];for(let d=a;d<=b;d++)c.push(d);return c})(a,b).map(a=>p(a))}n.flagGroups=(()=>{try{new o("(?i:)")}catch{return!1}return!0})(),n.unicodeSets=(()=>{try{new o("[[]]","v")}catch{return!1}return!0})(),n.bugFlagVLiteralHyphenIsRange=!!n.unicodeSets&&(()=>{try{new o(m`[\d\-a]`,"v")}catch{return!0}return!1})(),n.bugNestedClassIgnoresNegation=n.unicodeSets&&new o("[[^a]]","v").test("a"),l(304),l(305),m`[\p{L}\p{M}\p{N}\p{Pc}]`,`C Other
Cc Control cntrl
Cf Format
Cn Unassigned
Co Private_Use
Cs Surrogate
L Letter
LC Cased_Letter
Ll Lowercase_Letter
Lm Modifier_Letter
Lo Other_Letter
Lt Titlecase_Letter
Lu Uppercase_Letter
M Mark Combining_Mark
Mc Spacing_Mark
Me Enclosing_Mark
Mn Nonspacing_Mark
N Number
Nd Decimal_Number digit
Nl Letter_Number
No Other_Number
P Punctuation punct
Pc Connector_Punctuation
Pd Dash_Punctuation
Pe Close_Punctuation
Pf Final_Punctuation
Pi Initial_Punctuation
Po Other_Punctuation
Ps Open_Punctuation
S Symbol
Sc Currency_Symbol
Sk Modifier_Symbol
Sm Math_Symbol
So Other_Symbol
Z Separator
Zl Line_Separator
Zp Paragraph_Separator
Zs Space_Separator
ASCII
ASCII_Hex_Digit AHex
Alphabetic Alpha
Any
Assigned
Bidi_Control Bidi_C
Bidi_Mirrored Bidi_M
Case_Ignorable CI
Cased
Changes_When_Casefolded CWCF
Changes_When_Casemapped CWCM
Changes_When_Lowercased CWL
Changes_When_NFKC_Casefolded CWKCF
Changes_When_Titlecased CWT
Changes_When_Uppercased CWU
Dash
Default_Ignorable_Code_Point DI
Deprecated Dep
Diacritic Dia
Emoji
Emoji_Component EComp
Emoji_Modifier EMod
Emoji_Modifier_Base EBase
Emoji_Presentation EPres
Extended_Pictographic ExtPict
Extender Ext
Grapheme_Base Gr_Base
Grapheme_Extend Gr_Ext
Hex_Digit Hex
IDS_Binary_Operator IDSB
IDS_Trinary_Operator IDST
ID_Continue IDC
ID_Start IDS
Ideographic Ideo
Join_Control Join_C
Logical_Order_Exception LOE
Lowercase Lower
Math
Noncharacter_Code_Point NChar
Pattern_Syntax Pat_Syn
Pattern_White_Space Pat_WS
Quotation_Mark QMark
Radical
Regional_Indicator RI
Sentence_Terminal STerm
Soft_Dotted SD
Terminal_Punctuation Term
Unified_Ideograph UIdeo
Uppercase Upper
Variation_Selector VS
White_Space space
XID_Continue XIDC
XID_Start XIDS`.split(/\s/).map(a=>[a.replace(/[- _]+/g,"").toLowerCase(),a]),l(383),l(383),l(223),l(7838),l(107),l(8490),l(229),l(8491),l(969),l(8486),new Map([p(453),p(456),p(459),p(498),...q(8072,8079),...q(8088,8095),...q(8104,8111),p(8124),p(8140),p(8188)]),m`[\p{Alpha}\p{Nd}]`,m`\p{Alpha}`,m`\p{ASCII}`,m`[\p{Zs}\t]`,m`\p{Cc}`,m`\p{Nd}`,m`[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]`,m`\p{Lower}`,m`[[\P{space}&&\P{Cc}&&\P{Cn}&&\P{Cs}]\p{Zs}]`,m`[\p{P}\p{S}]`,m`\p{space}`,m`\p{Upper}`,m`[\p{Alpha}\p{M}\p{Nd}\p{Pc}]`,m`\p{AHex}`,m`\t`,m`\n`,m`\v`,m`\f`,m`\r`,m`\u2028`,m`\u2029`,m`\uFEFF`,a.i(945546),a.i(576114),a.s([],190423),a.i(190423),a.S([b,"createHighlighter,u"],424420)}]);