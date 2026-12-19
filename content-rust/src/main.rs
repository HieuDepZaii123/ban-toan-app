mod library;
mod banks;
use serde_json::{json, Value};
use std::{collections::HashSet, fs, path::Path};

type Text = &'static str;
struct Bank {
    id: Text,
    name: Text,
    desc: Text,
    questions: &'static [Question],
}
struct Question {
    text: Text,
    answer: Answer,
    steps: &'static [Text],
}
enum Answer {
    Choice(&'static [Text], usize),
    Number(f64, Option<f64>),
}

fn export(q: &Question) -> Value {
    assert!(!q.text.trim().is_empty() && !q.steps.is_empty());
    assert!(q.steps.iter().all(|s| !s.trim().is_empty()));
    let mut row = json!({"t": q.text, "steps": q.steps});
    match q.answer {
        Answer::Choice(options, index) => {
            assert!(options.len() >= 2 && index < options.len(), "{}", q.text);
            assert!(options.iter().all(|s| !s.trim().is_empty()));
            row["choices"] = json!(options);
            row["answer"] = json!(index);
        }
        Answer::Number(value, tolerance) => {
            assert!(value.is_finite());
            row["numeric"] = json!(value);
            if let Some(t) = tolerance {
                assert!(t.is_finite() && t >= 0.0);
                row["tol"] = json!(t);
            }
        }
    }
    row
}

fn main() {
    let mut ids = HashSet::new();
    let mut data = Vec::new();
    for b in banks::BANKS {
        assert!(ids.insert(b.id) && !b.questions.is_empty());
        let questions: Vec<_> = b.questions.iter().map(export).collect();
        data.push(json!({"id": b.id, "name": b.name, "desc": b.desc, "questions": questions}));
    }
    let path = Path::new(env!("CARGO_MANIFEST_DIR")).join("../src/content/assessment.generated.ts");
    let output = format!("// Generated from content-rust/src/banks.rs. Run npm run content:generate.\nimport type {{ AssessBank }} from \"./assessBank.ts\";\nconst banks: AssessBank[] = {};\nexport default banks;\n", serde_json::to_string_pretty(&data).unwrap());
    match std::env::args().nth(1).as_deref() {
        Some("--write") => fs::write(path, output).unwrap(),
        None => {
            if fs::read_to_string(path).unwrap().replace("\r\n", "\n") != output {
                panic!("Run npm run content:generate");
            }
        }
        _ => panic!("Expected --write or no arguments"),
    }
    library::generate(std::env::args().nth(1).as_deref() == Some("--write"));
}
