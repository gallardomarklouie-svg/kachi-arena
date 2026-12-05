cd "$(dirname "$0")"
run(){ id=$1; shift; args=(); for r in "$@"; do args+=(-i "$r"); done
 codex exec -m gpt-6.2-astra --skip-git-repo-check -s workspace-write -C "$(pwd -W)" "${args[@]}" - < $id.txt > $id.log 2>&1; echo "$id $(ls -la $id.png 2>&1)"; }
run s1-titan feudal.png brawler.png ranger.png blue-screen-titan.png &
run s2-mage mage.png &
run s3-feudal feudal.png overclock-dragon.png &
run s4-shadow shadow.png spyware-stalker.png &
run s5-clash brawler.png kitsune.png engineer.png firewall.png &
run s6-lineup mage.png feudal.png shadow.png brawler.png ranger.png engineer.png &
wait; echo ALLDONE
