// Windows par exe ko apna icon (Explorer, taskbar pin). Doosre platform par kuch nahi karta
fn main() {
    println!("cargo:rerun-if-changed=icons/icon.ico");
    if std::env::var("CARGO_CFG_TARGET_OS").as_deref() == Ok("windows") {
        embed_resource::compile("icons/app.rc", embed_resource::NONE)
            .manifest_optional()
            .expect("icon resource compile nahi hua");
    }
}
