// How each rule type is shown. Names come from the C# rule classes ([ReflowTag(Name = ...)]).
const RULES = {
	'Original Name': { label: 'Original name', icon: 'description', hint: 'The file\'s current name' },
	String: { label: 'Text', icon: 'text_fields', hint: 'Fixed text, like "_trip"' },
	'Auto Increment': { label: 'Number', icon: 'format_list_numbered', hint: '1, 2, 3… one per file' },
	Random: { label: 'Random', icon: 'casino', hint: 'Random letters or digits' },
	'Find & Replace': { label: 'Find & replace', icon: 'find_replace', hint: 'Swap part of the name' },
};

export const ruleInfo = name => RULES[name] || { label: name, icon: 'label', hint: '' };

// Option names come from C# properties ("StartFrom", "HasTrailingZero"); show them as words.
export const prettyName = name =>
	String(name)
		.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
		.toLowerCase()
		.replace(/^./, c => c.toUpperCase());
