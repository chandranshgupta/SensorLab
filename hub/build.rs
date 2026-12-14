// Phone helper (android/SensorStream.java ka jar) binary ke andar daalo. Jar `node android/build-helper.js` / app se banta hai;
// na ho to khali file, aur phone capture saaf bata dega ki is build mein helper nahi hai.
use std::{env, fs, path::PathBuf};

fn main() {
    let jar = PathBuf::from("../android/build/sl_sensors.jar");
    println!("cargo:rerun-if-changed={}", jar.display());
    // dashboard files binary ke andar hain: badlein to dobara embed hon
    println!("cargo:rerun-if-changed=../client");
    println!("cargo:rerun-if-changed=../android/app/android-app.js");
    let out = PathBuf::from(env::var("OUT_DIR").expect("OUT_DIR")).join("sl_sensors.jar");
    fs::write(out, fs::read(jar).unwrap_or_default()).expect("helper jar copy");
}
