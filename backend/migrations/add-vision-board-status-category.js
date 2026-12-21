const { supabase } = require("../common/config/supabase");

async function addVisionBoardStatusCategory() {
  console.log(
    "Adding status and category columns to vision_board..."
  );

  try {
    let needsStatus = false;
    let needsCategory = false;

    // Check whether the status column already exists
    const { error: statusCheckError } = await supabase
      .from("vision_board")
      .select("status")
      .limit(1);

    if (statusCheckError) {
      needsStatus = true;
    } else {
      console.log("✓ status column already exists.");
    }

    // Check whether the category column already exists
    const { error: categoryCheckError } = await supabase
      .from("vision_board")
      .select("category")
      .limit(1);

    if (categoryCheckError) {
      needsCategory = true;
    } else {
      console.log("✓ category column already exists.");
    }

    if (!needsStatus && !needsCategory) {
      console.log("✓ Nothing to do. Columns already exist.");
      return;
    }

    // Supabase JS cannot execute arbitrary ALTER TABLE SQL through
    // .from(). Therefore, this migration expects an RPC function
    // called exec_sql to exist.
    const statements = [];

    if (needsStatus) {
      statements.push(
        "ALTER TABLE public.vision_board ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';"
      );
    }

    if (needsCategory) {
      statements.push(
        "ALTER TABLE public.vision_board ADD COLUMN IF NOT EXISTS category TEXT;"
      );
    }

    const { error } = await supabase.rpc("exec_sql", {
      sql: statements.join("\n"),
    });

    if (error) {
      throw error;
    }

    console.log(
      "✓ status and category columns added successfully."
    );
  } catch (error) {
    console.error("✗ Failed to add status/category columns:");
    console.error(error);
    process.exitCode = 1;
  }
}

addVisionBoardStatusCategory();
