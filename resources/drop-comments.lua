-- Removes HTML comments, such as the instructions for scripts/check_code.py.
function RawBlock(el)
  if el.format:match("^html") and el.text:match("^%s*<!%-%-.-%-%->%s*$") then return {} end
end
