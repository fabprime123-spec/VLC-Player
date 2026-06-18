import { FlatList } from "react-native"
import { mockAudios } from "../../../data/mock.audios"
import { AudioCard } from "../../cards/AudioCard"

export function AllView() {

  return (
    <FlatList
      data={mockAudios}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <AudioCard audio={item} />}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        gap: 15,
        paddingBottom: 10
      }}

      removeClippedSubviews={true}
      initialNumToRender={15}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  )
}