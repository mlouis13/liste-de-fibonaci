function motdepasse(blaze) {
	if (blaze[0] != "b") {
		return false;
	} else if (blaze[1] != "l") {
		return false;
	} else if (blaze[2] != "u") {
		return false;
	} else if (blaze[3] != "n") {
		return false;
	} else if (blaze[4] != "a") {
		return false;
	} else if (blaze[5] != " ") {
		return false;
	} else if (blaze[6] != "p") {
		return false;
	} else if (blaze[7] != "r") {
		return false;
	} else if (blaze[8] != "i") {
		return false;
	} else if (blaze[9] != "m") {
		return false;
	} else if (blaze[10] != "e") {
		return false;
	} else {
		return "les bottineeeeeeeeeeeeeeees";
	}
}
console.log(motdepasse("bluna prime"));
