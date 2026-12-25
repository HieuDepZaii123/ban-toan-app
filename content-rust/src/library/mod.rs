mod translations;
mod practice;
mod grades_lop01;
mod grades_lop02;
mod grades_lop03;
mod grades_lop04;
mod grades_lop05;
mod grades_lop06;
mod grades_lop07;
mod grades_lop08;
mod grades_lop09;
mod grades_lop10;
mod grades_lop11;
mod grades_lop12;
mod university;
mod formula_book;
mod knowledge_linear_algebra;
mod knowledge_calculus_advanced;
mod knowledge_probability_advanced;
mod linear_algebra;
mod calculus_advanced;
mod probability_advanced;
mod grades_explain_low;
mod grades_explain_high;

type Export = (&'static str, &'static str, &'static Node);
static FILES: &[(&str, &str, &[Export])] = &[
    ("practice.generated", "import type { GradeQuestion } from \"../grades/practiceBank.ts\";", &[("handPractice", "GradeQuestion[]", &practice::HAND)]),
    ("grades/lop01", "import type { GradeBook } from \"./types.ts\";", &[("lop01", "GradeBook", &grades_lop01::LOP01)]),
    ("grades/lop02", "import type { GradeBook } from \"./types.ts\";", &[("lop02", "GradeBook", &grades_lop02::LOP02)]),
    ("grades/lop03", "import type { GradeBook } from \"./types.ts\";", &[("lop03", "GradeBook", &grades_lop03::LOP03)]),
    ("grades/lop04", "import type { GradeBook } from \"./types.ts\";", &[("lop04", "GradeBook", &grades_lop04::LOP04)]),
    ("grades/lop05", "import type { GradeBook } from \"./types.ts\";", &[("lop05", "GradeBook", &grades_lop05::LOP05)]),
    ("grades/lop06", "import type { GradeBook } from \"./types.ts\";", &[("lop06", "GradeBook", &grades_lop06::LOP06)]),
    ("grades/lop07", "import type { GradeBook } from \"./types.ts\";", &[("lop07", "GradeBook", &grades_lop07::LOP07)]),
    ("grades/lop08", "import type { GradeBook } from \"./types.ts\";", &[("lop08", "GradeBook", &grades_lop08::LOP08)]),
    ("grades/lop09", "import type { GradeBook } from \"./types.ts\";", &[("lop09", "GradeBook", &grades_lop09::LOP09)]),
    ("grades/lop10", "import type { GradeBook } from \"./types.ts\";", &[("lop10", "GradeBook", &grades_lop10::LOP10)]),
    ("grades/lop11", "import type { GradeBook } from \"./types.ts\";", &[("lop11", "GradeBook", &grades_lop11::LOP11)]),
    ("grades/lop12", "import type { GradeBook } from \"./types.ts\";", &[("lop12", "GradeBook", &grades_lop12::LOP12)]),
    ("university", "", &[("UNI_TOPICS", "UniTopic[]", &university::UNI_TOPICS)]),
    ("formulaBook", "", &[("formulaGroups", "FormulaGroup[]", &formula_book::FORMULAGROUPS)]),
    ("knowledge/linear-algebra", "import type { TopicKnowledge } from \"./types.ts\";", &[("linearAlgebraKnowledge", "TopicKnowledge", &knowledge_linear_algebra::LINEARALGEBRAKNOWLEDGE)]),
    ("knowledge/calculus-advanced", "import type { TopicKnowledge } from \"./types.ts\";", &[("calculusAdvancedKnowledge", "TopicKnowledge", &knowledge_calculus_advanced::CALCULUSADVANCEDKNOWLEDGE)]),
    ("knowledge/probability-advanced", "import type { TopicKnowledge } from \"./types.ts\";", &[("probabilityAdvancedKnowledge", "TopicKnowledge", &knowledge_probability_advanced::PROBABILITYADVANCEDKNOWLEDGE)]),
    ("linear-algebra", "import type { Lesson, Question } from \"./types.ts\";", &[("linearAlgebraLesson", "Lesson", &linear_algebra::LINEARALGEBRALESSON), ("linearAlgebraQuestions", "Question[]", &linear_algebra::LINEARALGEBRAQUESTIONS)]),
    ("calculus-advanced", "import type { Lesson, Question } from \"./types.ts\";", &[("calculusAdvancedLesson", "Lesson", &calculus_advanced::CALCULUSADVANCEDLESSON), ("calculusAdvancedQuestions", "Question[]", &calculus_advanced::CALCULUSADVANCEDQUESTIONS)]),
    ("probability-advanced", "import type { Lesson, Question } from \"./types.ts\";", &[("probabilityAdvancedLesson", "Lesson", &probability_advanced::PROBABILITYADVANCEDLESSON), ("probabilityAdvancedQuestions", "Question[]", &probability_advanced::PROBABILITYADVANCEDQUESTIONS)]),
    ("grades/explainLow", "import type { Explain } from \"./explain.ts\";", &[("EXPLAIN_LOW", "Record<string, Explain>", &grades_explain_low::EXPLAIN_LOW)]),
    ("grades/explainHigh", "import type { Explain } from \"./explain.ts\";", &[("EXPLAIN_HIGH", "Record<string, Explain>", &grades_explain_high::EXPLAIN_HIGH)]),
];

use std::{collections::HashSet, fs, path::Path};

enum Node {
    Text(&'static str),
    Int(i64),
    Float(f64),
    Bool(bool),
    Undefined,
    List(&'static [Node]),
    Object(&'static [(&'static str, Node)]),
}

fn quote(s: &str) -> String {
    serde_json::to_string(s).unwrap()
}

impl Node {
    fn render(&self, depth: usize) -> String {
        let pad = "  ".repeat(depth);
        let block = |open: &str, rows: Vec<String>, close: &str| {
            if rows.is_empty() { return format!("{open}{close}"); }
            let sep = format!(",\n{pad}  ");
            format!("{open}\n{pad}  {}\n{pad}{close}", rows.join(&sep))
        };
        match self {
            Self::Text(s) => quote(s),
            Self::Int(i) => i.to_string(),
            Self::Float(x) => x.to_string(),
            Self::Bool(b) => b.to_string(),
            Self::Undefined => "undefined".into(),
            Self::List(items) => block("[", items.iter().map(|n| n.render(depth+1)).collect(), "]"),
            Self::Object(fields) => {
                let mut keys = HashSet::new();
                block("{", fields.iter().map(|(k,v)| {
                    assert!(keys.insert(k) && *k != "__proto__", "invalid field {k}");
                    format!("{}: {}", quote(k), v.render(depth+1))
                }).collect(), "}")
            }
        }
    }
}

pub(super) fn generate(write: bool) {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("../src/content");
    for &(file, source) in translations::DICTS {
        let _: std::collections::BTreeMap<String, String> =
            serde_json::from_str(source).unwrap_or_else(|e| panic!("{file}: {e}"));
        let path = root.join(file);
        if fs::read_to_string(&path).unwrap_or_default().replace("\r\n", "\n") != source {
            assert!(write, "{file}: run npm run content:generate");
            fs::write(path, source).unwrap();
        }
    }
    for &(name, imports, exports) in FILES {
        let (file, header) = match name {
            "university" => ("university.generated", "import type { UniTopic } from \"./university.ts\";"),
            "formulaBook" => ("formulaBook.generated", "import type { FormulaGroup } from \"./formulaBook.ts\";"),
            _ => (name, imports),
        };
        let path = root.join(format!("{file}.ts"));
        let mut ts = format!("// Generated from content-rust/src/library. Run npm run content:generate.\n{header}\n");
        for (key, ty, value) in exports {
            ts.push_str(&format!("\nexport const {key}: {ty} = {};\n", value.render(0)));
        }
        let existing = fs::read_to_string(&path).unwrap_or_default().replace("\r\n", "\n");
        if existing != ts {
            assert!(write, "{file}: run npm run content:generate");
            fs::write(path, ts).unwrap();
        }
    }
}
