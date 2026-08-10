-- Populate default tee boxes for members in the player directory.
-- Men default to the Yellow tee (standard men's tee); women default to the Red
-- tee (the White tee has no ladies course/slope rating, so it is not a valid
-- default for female members). Only fill in members without an explicit choice.

UPDATE "player_directory"
SET "default_tee" = 'Yellow',
    "updated_at" = now()
WHERE "gender" = 'male'
  AND ("default_tee" IS NULL OR "default_tee" = '');

UPDATE "player_directory"
SET "default_tee" = 'Red',
    "updated_at" = now()
WHERE "gender" = 'female'
  AND ("default_tee" IS NULL OR "default_tee" = '');
