import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Post } from '../services/api';

interface PostCardProps {
  post: Post;
  onPress: () => void;
}

export default function PostCard({ post, onPress }: PostCardProps) {
  return (
   <Pressable
  onPress={onPress}
  style={({ pressed }) => [
    styles.card,
    pressed && styles.pressed,
  ]}
>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {post.user_id.toString().charAt(0)}
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.user}>User {post.user_id}</Text>

        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>

        <Text style={styles.body} numberOfLines={3}>
          {post.body}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  pressed: {
    opacity: 0.7,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  user: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 5,
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  body: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6b7280',
  },
});