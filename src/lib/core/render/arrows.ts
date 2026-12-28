/** The sixteen points of the compass, as exits are named by them. */
const POINTS = [
	'north',
	'north-north-east',
	'north-east',
	'east-north-east',
	'east',
	'east-south-east',
	'south-east',
	'south-south-east',
	'south',
	'south-south-west',
	'south-west',
	'west-south-west',
	'west',
	'west-north-west',
	'north-west',
	'north-north-west'
];

/** An exit's arrow, in degrees from north, from the compass point it is named by. */
export const arrowOf = (label: string) => POINTS.indexOf(label.replace(/\s*\(.*$/, '')) * 22.5;
